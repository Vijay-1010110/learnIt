import { prisma } from '../src/lib/prisma';

async function main() {
  const roadmaps = await prisma.roadmap.findMany({
    include: {
      levels: {
        include: {
          courses: {
            include: {
              course: true
            }
          }
        }
      }
    }
  });

  console.log("Roadmaps and linked courses:\n");
  for (const rm of roadmaps) {
    console.log(`Roadmap: "${rm.title}" (${rm.id})`);
    for (const lvl of rm.levels) {
      console.log(`  Level: "${lvl.title}"`);
      for (const rc of lvl.courses) {
        console.log(`    -> Course: "${rc.course.title}" (${rc.course.id}) [Status: ${rc.course.status}]`);
      }
    }
  }
}

main().finally(() => prisma.$disconnect());
