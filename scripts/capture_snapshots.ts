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

    const chapter = await prisma.chapter.findFirst({
        where: { order: 10, title: { contains: "Trigonometry" } },
        include: { lessons: { include: { slides: true }, orderBy: { order: 'asc' } } }
    });

    if (!chapter || !chapter.lessons.length) {
        console.error("Chapter 10 Trigonometry Basics not found.");
        return;
    }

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

    // Lesson 6 (Finding Angles)
    const lesson = chapter.lessons[5];
    const url = `http://localhost:3000/lessons/${lesson.id}`;
    console.log(`Navigating to Lesson 6: ${lesson.title}`);

    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));

    // Step 1: Click "Reverse (Inverse Sine) 🔄"
    let btn = await page.$('button');
    if (btn) {
        await btn.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 600)));
    }

    // Step 2: Click "Calculate Angle 🧮"
    btn = await page.$('button');
    if (btn) {
        await btn.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 800)));
    }

    const outPath = path.join(artifactDir, `ch10_l6_angle_arc_fixed_snapshot.png`);
    await page.screenshot({ path: outPath });
    console.log(`Captured Lesson 6 State 3 snapshot to: ${outPath}`);

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
