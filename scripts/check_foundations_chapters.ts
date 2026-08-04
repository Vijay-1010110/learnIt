import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const courses = await prisma.course.findMany({
        where: { title: { contains: 'Foundations' } },
        include: {
            chapters: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' },
                        include: {
                            slides: true
                        }
                    }
                }
            }
        }
    });

    for (const c of courses) {
        console.log(`\n======================================================`);
        console.log(`COURSE: [${c.title}] (ID: ${c.id})`);
        console.log(`======================================================`);
        console.log(`Total Chapters: ${c.chapters.length}`);
        for (const ch of c.chapters) {
            console.log(`  Chapter ${ch.order}: [${ch.title}] (ID: ${ch.id}) - Lessons: ${ch.lessons.length}`);
            for (const l of ch.lessons) {
                console.log(`    - Lesson ${l.order}: [${l.title}] (ID: ${l.id}) - Slides: ${l.slides.length}`);
            }
        }
    }
}

main().catch(console.error).finally(() => prisma.$disconnect());
