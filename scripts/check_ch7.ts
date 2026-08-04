import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function check() {
    const chapters = await prisma.chapter.findMany({
        where: { title: { contains: 'Functions' } },
        include: {
            course: true,
            lessons: {
                include: {
                    slides: true
                }
            }
        }
    });

    console.log("Found chapters matching 'Functions':", chapters.length);
    for (const ch of chapters) {
        console.log(`\nCourse: [${ch.course.title}] (ID: ${ch.course.id})`);
        console.log(`Chapter: [${ch.title}] (ID: ${ch.id}, Order: ${ch.order})`);
        console.log(`Lessons count: ${ch.lessons.length}`);
        for (const les of ch.lessons) {
            console.log(`  - Lesson: [${les.title}] (ID: ${les.id}, Order: ${les.order}), Slides: ${les.slides.length}`);
        }
    }
}

check().finally(() => prisma.$disconnect());
