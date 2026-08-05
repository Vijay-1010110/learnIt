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
        include: { lessons: { include: { slides: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } } }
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

    // Lesson 2: Pythagoras Theorem
    const lesson = chapter.lessons[1];
    console.log(`Navigating to Lesson 2: ${lesson.title}`);

    await page.goto(`http://localhost:3000/lessons/${lesson.id}`, { waitUntil: 'networkidle2', timeout: 15000 });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));

    // Slide 1 Snapshot
    const outPath1 = path.join(artifactDir, `ch10_l2_slide1_snapshot.png`);
    await page.screenshot({ path: outPath1 });
    console.log(`Captured Lesson 2 Slide 1 snapshot to: ${outPath1}`);

    // Click interactive button on Slide 1 to complete it, then click Continue ->
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const toolBtn = btns.find(b => b.textContent?.includes('Shortcut'));
        if (toolBtn) toolBtn.click();
    });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 800)));

    // Click Continue -> button
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const continueBtn = btns.find(b => b.textContent?.includes('Continue') || b.textContent?.includes('Next'));
        if (continueBtn) continueBtn.click();
    });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));

    // Slide 2 Snapshot (Initial state of Slide 2)
    const outPath2 = path.join(artifactDir, `ch10_l2_slide2_snapshot.png`);
    await page.screenshot({ path: outPath2 });
    console.log(`Captured Lesson 2 Slide 2 snapshot to: ${outPath2}`);

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
