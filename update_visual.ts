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

  if (!slide) {
    console.error('Slide not found');
    process.exit(1);
  }

  const newConfig = {
    schemaVersion: 3,
    playgroundType: 'BAKED_ANIMATION',
    assetUrl: '/assets/videos/candle_melting.webm',
    assetType: 'webm',
    playbackOptions: { loop: true, showControls: false },
    clickZones: [
      { id: "zone-candle", x: 45, y: 60, width: 10, height: 20, isCorrect: true, feedbackText: "Correct! The candle melts over time, proving change." },
      { id: "zone-clock", x: 80, y: 10, width: 15, height: 15, isCorrect: true, feedbackText: "Exactly. The clock hands are moving." },
      { id: "zone-table", x: 10, y: 80, width: 80, height: 20, isCorrect: false, feedbackText: "The table isn't changing. Look for movement!" }
    ],
    challengeLogic: { requiredCorrectClicks: 2, completionMessage: "Excellent observation! You've identified the variables that change over time in this environment." },
    layout: { width: '100%', float: 'none' }
  };

  const newContent = slide.content.replace('Waiting for INTERACTIVE_SCENE engine to load CH1_VIS001 (Observation Challenge)...', '');

  await prisma.slide.update({
    where: { id: slide.id },
    data: {
      content: newContent,
      sandboxConfigJson: JSON.stringify(newConfig)
    }
  });

  console.log('Slide updated successfully!');
}

main()
  .then(() => process.exit(0))
  .catch(e => {
    console.error(e);
    process.exit(1);
  });
