import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log("Cleaning up empty 0-slide chapters and lessons...");

    // Find all chapters
    const chapters = await prisma.chapter.findMany({
        include: {
            lessons: {
                include: {
                    slides: true
                }
            }
        }
    });

    let deletedChaptersCount = 0;
    let deletedLessonsCount = 0;

    for (const ch of chapters) {
        // Delete any lesson in this chapter that has 0 slides
        for (const l of ch.lessons) {
            if (l.slides.length === 0) {
                await prisma.lesson.delete({ where: { id: l.id } });
                deletedLessonsCount++;
            }
        }

        // Re-check remaining lessons in chapter
        const remainingLessons = await prisma.lesson.findMany({
            where: { chapterId: ch.id }
        });

        if (remainingLessons.length === 0) {
            await prisma.chapter.delete({ where: { id: ch.id } });
            deletedChaptersCount++;
        }
    }

    console.log(`Deleted ${deletedLessonsCount} empty lessons and ${deletedChaptersCount} empty chapters.`);

    // Re-index chapter orders for all courses so chapter order is strictly 1, 2, 3, ...
    const courses = await prisma.course.findMany({
        include: {
            chapters: {
                orderBy: { order: 'asc' }
            }
        }
    });

    for (const c of courses) {
        console.log(`Re-indexing chapters for course: ${c.title}`);
        for (let i = 0; i < c.chapters.length; i++) {
            await prisma.chapter.update({
                where: { id: c.chapters[i].id },
                data: { order: i + 1 }
            });
        }
    }

    console.log("Cleanup and re-indexing completed successfully!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
