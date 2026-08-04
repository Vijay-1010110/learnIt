import { PrismaClient } from '@prisma/client';
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { signAuth } from '../src/lib/auth';

const prisma = new PrismaClient();

async function main() {
    const artifactDir = `C:\\Users\\Vijay\\.gemini\\antigravity\\brain\\b6f2d563-0482-4327-a569-6243b744e63e\\.user_uploaded`;
    if (!fs.existsSync(artifactDir)) {
        fs.mkdirSync(artifactDir, { recursive: true });
    }

    const lesson = await prisma.lesson.findFirst({
        where: { title: { contains: "Grid" } }
    });

    if (!lesson) return;

    const adminUser = await prisma.user.findFirst();
    const userId = adminUser ? adminUser.id : 'admin_snapshot_id';
    const authToken = await signAuth({ userId, role: 'SUPER_ADMIN' });

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    await page.setCookie({
        name: 'auth_token',
        value: authToken,
        domain: 'localhost',
        path: '/',
        httpOnly: true,
        secure: false
    });

    const url = `http://localhost:3000/lessons/${lesson.id}`;
    console.log(`Navigating to Lesson 1 Page: ${url}`);

    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));

    // Click Show Town Square
    const btn1 = await page.$('button');
    if (btn1) {
        await btn1.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));
    }

    // Click Walk 3 East, 2 North
    const buttons = await page.$$('button');
    for (const b of buttons) {
        const txt = await page.evaluate(el => el.textContent, b);
        if (txt && txt.includes('Walk 3 East')) {
            console.log(`Clicking: ${txt.trim()}`);
            await b.click();
            await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1500)));
            break;
        }
    }

    const outPath = path.join(artifactDir, `ch8_l1_btn1.png`);
    await page.screenshot({ path: outPath });
    console.log(`Saved Lesson 1 snapshot to: ${outPath}`);

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
