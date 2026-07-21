import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const courses = await prisma.course.findMany();
  console.log('Courses count:', courses.length);
  for (const c of courses) {
    console.log(c.id, c.title, c.status);
  }
}
main().catch(console.error).finally(() => prisma.$disconnect());
