import { prisma } from '../src/lib/prisma';

async function main() {
  const courses = await prisma.course.findMany({
    include: {
      chapters: {
        orderBy: { order: 'asc' },
        include: {
          lessons: {
            orderBy: { order: 'asc' },
            include: {
              slides: { select: { id: true, isPreview: true } }
            }
          }
        }
      }
    }
  });

  console.log(`Total Courses: ${courses.length}\n`);

  for (const course of courses) {
    console.log(`Course: "${course.title}"`);
    console.log(`  ID: ${course.id}`);
    console.log(`  Status: ${course.status}`);
    console.log(`  Language: ${course.language}`);
    console.log(`  PricingType: ${course.pricingType}`);
    console.log(`  Chapters Count: ${course.chapters.length}`);

    let totalLessons = 0;
    let zeroSlideLessons: string[] = [];

    for (const ch of course.chapters) {
      totalLessons += ch.lessons.length;
      for (const l of ch.lessons) {
        if (l.slides.length === 0) {
          zeroSlideLessons.push(`Chapter "${ch.title}" -> Lesson "${l.title}" (${l.id})`);
        }
      }
    }

    console.log(`  Total Lessons: ${totalLessons}`);
    if (zeroSlideLessons.length > 0) {
      console.log(`  WARNING: ${zeroSlideLessons.length} lessons have 0 slides!`);
      zeroSlideLessons.forEach(z => console.log(`    - ${z}`));
    }
    console.log('--------------------------------------------------');
  }
}

main().finally(() => prisma.$disconnect());
