import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const c = await prisma.course.findUnique({
    where: { id: 'ba3df9ce-1277-4e18-838f-0cfdddd448f2' },
    include: { chapters: { include: { lessons: true } } }
  });
  console.log(JSON.stringify(c?.chapters, null, 2));
}
main().catch(console.error).finally(() => prisma.$disconnect());
