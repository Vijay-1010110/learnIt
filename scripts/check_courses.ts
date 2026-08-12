import { prisma } from '../src/lib/prisma';

async function main() {
  const courses = await prisma.course.findMany({
    select: {
      id: true,
      title: true,
      status: true,
      chapters: {
        select: {
          id: true,
          title: true,
          _count: { select: { lessons: true } }
        }
      }
    }
  });
  console.log(JSON.stringify(courses, null, 2));
}

main().finally(() => prisma.$disconnect());
