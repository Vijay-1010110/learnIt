import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    where: { title: 'The Language of Mathematics', status: 'DRAFT' },
    include: { chapters: { include: { lessons: { include: { slides: true } } } } },
    orderBy: { createdAt: 'desc' }
  });

  const course = courses[0];
  const slide = course.chapters[0].lessons[0].slides.find((s: any) => s.title === 'Observation Comes First');

  const config = JSON.parse(slide.sandboxConfigJson);
  config.assetUrl = '/assets/interactives/candle_melting.gif';
  config.assetType = 'gif';

  await prisma.slide.update({
    where: { id: slide.id },
    data: {
      sandboxConfigJson: JSON.stringify(config)
    }
  });

  console.log('Slide updated successfully!');
}

main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
