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
        console.error("Chapter 10 Trigonometry Basics not found or has no lessons.");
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

    console.log(`Starting Visual Snapshots Audit for Chapter 10 Trigonometry (${chapter.lessons.length} lessons)...`);

    for (let lIdx = 0; lIdx < chapter.lessons.length; lIdx++) {
        const lesson = chapter.lessons[lIdx];
        const url = `http://localhost:3000/lessons/${lesson.id}`;
        console.log(`Navigating to Lesson ${lIdx + 1}: ${lesson.title}`);

        await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1200)));

        const outPath = path.join(artifactDir, `ch10_trig_l${lIdx + 1}_snapshot.png`);
        await page.screenshot({ path: outPath });
        console.log(`Captured Lesson ${lIdx + 1} snapshot to: ${outPath}`);
    }

    await browser.close();
    console.log("All Chapter 10 Trigonometry visual snapshots captured successfully!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
