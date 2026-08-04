import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fix() {
    console.log("Fixing Chapter 7 404 error...");

    const enCourse = await prisma.course.findFirst({ where: { title: "Mathematical Foundations" } });
    const hiCourse = await prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } });

    if (!enCourse || !hiCourse) {
        console.error("Courses not found.");
        return;
    }

    const courses = [
        { db: enCourse, isHindi: false },
        { db: hiCourse, isHindi: true }
    ];

    for (const c of courses) {
        // Find all chapters matching "Functions" in this course
        const chapters = await prisma.chapter.findMany({
            where: {
                courseId: c.db.id,
                OR: [
                    { title: { contains: 'Functions' } },
                    { title: { contains: 'फलन' } }
                ]
            },
            include: {
                lessons: {
                    include: {
                        slides: true
                    }
                }
            }
        });

        console.log(`\nCourse: ${c.db.title}`);
        for (const ch of chapters) {
            const totalSlides = ch.lessons.reduce((acc, l) => acc + l.slides.length, 0);
            console.log(`  Chapter ID: ${ch.id} | Title: "${ch.title}" | Order: ${ch.order} | Lessons: ${ch.lessons.length} | Total Slides: ${totalSlides}`);
            
            // If this chapter has 0 total slides, delete its lessons and chapter to remove 404 duplicates!
            if (totalSlides === 0) {
                console.log(`  🗑️ Deleting empty dummy chapter "${ch.title}" (ID: ${ch.id})...`);
                await prisma.slide.deleteMany({ where: { lesson: { chapterId: ch.id } } });
                await prisma.lesson.deleteMany({ where: { chapterId: ch.id } });
                await prisma.chapter.delete({ where: { id: ch.id } });
            }
        }
    }

    console.log("\nCleanup complete! Re-running seed_ch7_functions.ts...");
}

fix().catch(e => console.error(e)).finally(() => prisma.$disconnect());
