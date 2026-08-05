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
    const url = `http://localhost:3000/lessons/${lesson.id}`;
    console.log(`Navigating to Lesson 2: ${lesson.title}`);

    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));

    // Step 1 -> Step 2
    let btn = await page.$('button');
    if (btn) await btn.click();
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 500)));

    // Step 2 -> Step 3
    btn = await page.$('button');
    if (btn) await btn.click();
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 500)));

    // Step 3 -> Step 4 (Combine Areas into Hypotenuse Square)
    btn = await page.$('button');
    if (btn) await btn.click();
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 800)));

    const outPath1 = path.join(artifactDir, `ch10_l2_step4_fixed_snapshot.png`);
    await page.screenshot({ path: outPath1 });
    console.log(`Captured Lesson 2 Slide 1 Step 4 snapshot to: ${outPath1}`);

    // Click "Continue ➔" button at bottom right to advance to Slide 2
    const clicked = await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const contBtn = buttons.find(b => b.textContent && b.textContent.includes('Continue'));
        if (contBtn) {
            contBtn.click();
            return true;
        }
        return false;
    });

    if (clicked) {
        console.log("Clicked Continue button. Waiting for Slide 2...");
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));
    } else {
        console.log("Continue button not found, navigating directly to Slide 2 URL...");
        const slide2 = lesson.slides[1];
        if (slide2) {
            await page.goto(`http://localhost:3000/lessons/${lesson.id}?slide=${slide2.id}`, { waitUntil: 'networkidle2' });
            await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));
        }
    }

    const outPath2 = path.join(artifactDir, `ch10_l2_slide2_snapshot.png`);
    await page.screenshot({ path: outPath2 });
    console.log(`Captured Lesson 2 Slide 2 snapshot to: ${outPath2}`);

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
