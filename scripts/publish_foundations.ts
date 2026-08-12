import { prisma } from '../src/lib/prisma';

async function main() {
  const result = await prisma.course.updateMany({
    where: {
      title: {
        in: [
          "Mathematical Foundations",
          "गणितीय नींव (Mathematical Foundations)"
        ]
      }
    },
    data: {
      status: "PUBLISHED"
    }
  });

  console.log(`Updated ${result.count} courses to PUBLISHED.`);
}

main().finally(() => prisma.$disconnect());
