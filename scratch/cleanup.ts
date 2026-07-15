import { prisma } from '../src/lib/prisma';

async function main() {
  const courses = await prisma.course.findMany();
  for (const course of courses) {
    const instructor = await prisma.instructor.findUnique({ where: { id: course.authorId } });
    if (!instructor) {
      console.log(`Deleting orphaned course: ${course.id}`);
      await prisma.course.delete({ where: { id: course.id } });
    }
  }
}

main().catch(console.error).finally(() => process.exit(0));
