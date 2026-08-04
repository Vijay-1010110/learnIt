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
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));

    // Click Show Town Square
    const btn1 = await page.$('button');
    if (btn1) {
        await btn1.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
    }

    // Click Step 1: Walk 3 Blocks East
    const buttons1 = await page.$$('button');
    for (const b of buttons1) {
        const txt = await page.evaluate(el => el.textContent, b);
        if (txt && txt.includes('Step 1')) {
            console.log(`Clicking: ${txt.trim()}`);
            await b.click();
            await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1500)));
            break;
        }
    }

    const outStep1 = path.join(artifactDir, `ch8_l1_step1_east.png`);
    await page.screenshot({ path: outStep1 });
    console.log(`Saved Step 1 (East) snapshot to: ${outStep1}`);

    // Click Step 2: Turn & Walk 2 Blocks North
    const buttons2 = await page.$$('button');
    for (const b of buttons2) {
        const txt = await page.evaluate(el => el.textContent, b);
        if (txt && txt.includes('Step 2')) {
            console.log(`Clicking: ${txt.trim()}`);
            await b.click();
            await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1500)));
            break;
        }
    }

    const outStep2 = path.join(artifactDir, `ch8_l1_step2_north.png`);
    await page.screenshot({ path: outStep2 });
    console.log(`Saved Step 2 (North) snapshot to: ${outStep2}`);

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
