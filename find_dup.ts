import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const courseIdToDelete = 'c17ae909-5fab-4d03-8e35-6e3bc3596684';

  try {
    // Delete the course (Prisma schema should have cascade delete set up, but let's do it manually just in case)
    const chapters = await prisma.chapter.findMany({ where: { courseId: courseIdToDelete } });
    for (const ch of chapters) {
      const lessons = await prisma.lesson.findMany({ where: { chapterId: ch.id } });
      for (const l of lessons) {
        await prisma.slide.deleteMany({ where: { lessonId: l.id } });
      }
      await prisma.lesson.deleteMany({ where: { chapterId: ch.id } });
    }
    await prisma.chapter.deleteMany({ where: { courseId: courseIdToDelete } });
    
    await prisma.course.delete({ where: { id: courseIdToDelete } });
    console.log(`Successfully deleted duplicate course: ${courseIdToDelete}`);
  } catch (error) {
    console.error('Failed to delete course:', error);
  }
}

main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
