import { prisma } from '../src/lib/prisma';

async function main() {
  const courses = await prisma.course.findMany({
    where: {
      title: {
        in: ["Mathematical Foundations", "गणितीय नींव (Mathematical Foundations)"]
      }
    },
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
    console.log(`\n=== Course: ${c.title} (${c.id}) [Status: ${c.status}] ===`);
    for (const ch of c.chapters) {
      console.log(`\n  Chapter ${ch.order}: ${ch.title} (${ch.lessons.length} lessons)`);
      for (const l of ch.lessons) {
        console.log(`    Lesson ${l.order}: ${l.title} (${l.id}) -> ${l.slides.length} slides`);
        if (l.slides.length === 0) {
          console.log(`      ❌ 0 SLIDES FOUND!`);
        }
      }
    }
  }
}

main().finally(() => prisma.$disconnect());
