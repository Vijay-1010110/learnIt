import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
  const courses = await prisma.course.findMany({
    include: { chapters: { include: { lessons: { include: { slides: true } } } } }
  });
  console.log(JSON.stringify(courses, null, 2));
}
check().catch(console.error).finally(() => prisma.$disconnect());
