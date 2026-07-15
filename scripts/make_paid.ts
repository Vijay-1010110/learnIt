import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany();
  
  if (courses.length === 0) {
    console.log("No courses found. Please run `npx prisma db seed` first.");
    return;
  }

  // Update all courses to be PAID and cost $49.99
  for (const c of courses) {
    await prisma.course.update({
      where: { id: c.id },
      data: {
        pricingType: 'PAID',
        price: 49.99,
        status: 'PUBLISHED'
      }
    });
    console.log(`Updated course ${c.title} (ID: ${c.id}) to PAID $49.99.`);
    console.log(`Checkout URL: http://localhost:3000/courses/${c.id}`);
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
