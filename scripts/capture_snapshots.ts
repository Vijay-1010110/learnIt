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

    // Slide 1: 90-degree Hinge
    await page.goto(`http://localhost:3000/lessons/${lesson.id}`, { waitUntil: 'networkidle2', timeout: 15000 });
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
    const outPath1 = path.join(artifactDir, `ch10_l2_slide1_snapshot.png`);
    await page.screenshot({ path: outPath1 });
    console.log(`Captured Lesson 2 Slide 1 snapshot to: ${outPath1}`);

    // Slide 2: Tile Grids
    if (lesson.slides[1]) {
        await page.goto(`http://localhost:3000/lessons/${lesson.id}?slide=${lesson.slides[1].id}`, { waitUntil: 'networkidle2' });
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
        // Click button 1 & 2 to build tiles
        let btn = await page.$('button');
        if (btn) await btn.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 400)));
        btn = await page.$('button');
        if (btn) await btn.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 600)));
        const outPath2 = path.join(artifactDir, `ch10_l2_slide2_snapshot.png`);
        await page.screenshot({ path: outPath2 });
        console.log(`Captured Lesson 2 Slide 2 snapshot to: ${outPath2}`);
    }

    // Slide 3: Rearrangement Proof
    if (lesson.slides[2]) {
        await page.goto(`http://localhost:3000/lessons/${lesson.id}?slide=${lesson.slides[2].id}`, { waitUntil: 'networkidle2' });
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
        const btn = await page.$('button');
        if (btn) await btn.click();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 800)));
        const outPath3 = path.join(artifactDir, `ch10_l2_slide3_snapshot.png`);
        await page.screenshot({ path: outPath3 });
        console.log(`Captured Lesson 2 Slide 3 snapshot to: ${outPath3}`);
    }

    // Slide 4: Math Equation Solver
    if (lesson.slides[3]) {
        await page.goto(`http://localhost:3000/lessons/${lesson.id}?slide=${lesson.slides[3].id}`, { waitUntil: 'networkidle2' });
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1000)));
        const outPath4 = path.join(artifactDir, `ch10_l2_slide4_snapshot.png`);
        await page.screenshot({ path: outPath4 });
        console.log(`Captured Lesson 2 Slide 4 snapshot to: ${outPath4}`);
    }

    await browser.close();
}

main().catch(console.error).finally(() => prisma.$disconnect());
