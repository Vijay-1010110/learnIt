import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const l = await prisma.lesson.findUnique({
    where: { id: 'a1bb44c1-ce94-4485-bf51-e82c8dfceb27' },
    include: { slides: true }
  });
  console.log('Slides count:', l?.slides.length);
}
main().catch(console.error).finally(() => prisma.$disconnect());
