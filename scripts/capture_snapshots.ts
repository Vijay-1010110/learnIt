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

    // Find Chapter 8
    const chapter = await prisma.chapter.findFirst({
        where: { title: { contains: "Graphing" } },
        include: {
            lessons: {
                orderBy: { order: 'asc' },
                include: { slides: { orderBy: { order: 'asc' } } }
            }
        }
    });

    if (!chapter) {
        console.error("Chapter 8 not found in database.");
        return;
    }

    console.log(`Found Chapter: ${chapter.title} with ${chapter.lessons.length} lessons.`);

    // Generate valid Auth JWT Token for admin access
    const adminUser = await prisma.user.findFirst();
    const userId = adminUser ? adminUser.id : 'admin_snapshot_id';
    const authToken = await signAuth({ userId, role: 'SUPER_ADMIN' });

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    // Set auth cookie
    await page.setCookie({
        name: 'auth_token',
        value: authToken,
        domain: 'localhost',
        path: '/',
        httpOnly: true,
        secure: false
    });

    const snapshotSummary: string[] = [];

    for (let i = 0; i < chapter.lessons.length; i++) {
        const lesson = chapter.lessons[i];
        const url = `http://localhost:3000/lessons/${lesson.id}`;
        console.log(`\nNavigating to Lesson ${i+1}: ${lesson.title} (${url})`);

        try {
            await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
            await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1500)));

            const lNum = i + 1;

            // Capture initial state
            const fname1 = `ch8_l${lNum}_initial.png`;
            const fpath1 = path.join(artifactDir, fname1);
            await page.screenshot({ path: fpath1 });
            snapshotSummary.push(`Lesson ${lNum} Initial: ${fpath1}`);
            console.log(`Saved Initial: ${fname1}`);

            // Find and click any action buttons on the page to trigger state transformations
            const buttons = await page.$$('button');
            for (let b = 0; b < Math.min(buttons.length, 3); b++) {
                try {
                    const btnText = await page.evaluate(el => el.textContent, buttons[b]);
                    if (btnText && (btnText.includes('Show') || btnText.includes('Draw') || btnText.includes('Walk') || btnText.includes('Plot') || btnText.includes('Next') || btnText.includes('Build') || btnText.includes('Start'))) {
                        console.log(`Clicking button: "${btnText.trim()}"`);
                        await buttons[b].click();
                        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 1800)));

                        const fnameState = `ch8_l${lNum}_btn${b+1}.png`;
                        const fpathState = path.join(artifactDir, fnameState);
                        await page.screenshot({ path: fpathState });
                        snapshotSummary.push(`Lesson ${lNum} Button ${b+1} (${btnText.trim()}): ${fpathState}`);
                        console.log(`Saved Button State: ${fnameState}`);
                    }
                } catch (e) {
                    // Ignore non-clickable
                }
            }

        } catch (err) {
            console.error(`Failed to snapshot lesson ${lesson.title}:`, err);
        }
    }

    await browser.close();

    console.log("\n--- SNAPSHOT SUMMARY ---");
    snapshotSummary.forEach(s => console.log(s));
}

main().catch(console.error).finally(() => prisma.$disconnect());
