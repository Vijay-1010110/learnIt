import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateLessonDiagram(titleContains: string, isHindi: boolean) {
  const lesson = await prisma.lesson.findFirst({
    where: { title: { contains: titleContains } },
    include: { slides: { orderBy: { order: 'asc' } } }
  });

  if (!lesson) {
    console.log(`Lesson containing '${titleContains}' not found.`);
    return;
  }

  const slide1 = lesson.slides.find(s => s.order === 1);
  const slide4 = lesson.slides.find(s => s.order === 4);

  if (!slide1 || !slide4) {
    console.log(`Slide 1 or Slide 4 not found for ${lesson.title}`);
    return;
  }

  const config = {
    playgroundType: "DRAG_AND_DROP",
    mediaUrl: "/assets/images/static_bicycle.svg",
    tools: isHindi ? [
      { id: 't1', iconName: 'scale', property: 'द्रव्यमान (Mass)', quantity: '12 kg', top: '25%', left: '20%' },
      { id: 't2', iconName: 'gauge', property: 'गति (Speed)', quantity: '18 km/h', top: '25%', left: '80%' },
      { id: 't3', iconName: 'ruler', property: 'पहिये का व्यास', quantity: '70 cm', top: '75%', left: '20%' },
      { id: 't4', iconName: 'tag', property: 'कीमत', quantity: '₹25000', top: '75%', left: '80%' }
    ] : [
      { id: 't1', iconName: 'scale', property: 'Mass', quantity: '12 kg', top: '25%', left: '20%' },
      { id: 't2', iconName: 'gauge', property: 'Speed', quantity: '18 km/h', top: '25%', left: '80%' },
      { id: 't3', iconName: 'ruler', property: 'Wheel Diameter', quantity: '70 cm', top: '75%', left: '20%' },
      { id: 't4', iconName: 'tag', property: 'Price', quantity: '$250', top: '75%', left: '80%' }
    ]
  };

  // Move the bicycle to Slide 4
  await prisma.slide.update({
    where: { id: slide4.id },
    data: {
      sandboxConfigJson: JSON.stringify(config)
    }
  });

  // Clear Slide 1
  await prisma.slide.update({
    where: { id: slide1.id },
    data: {
      sandboxConfigJson: "{}"
    }
  });

  console.log(`Updated Slide 4 and cleared Slide 1 for ${lesson.title}`);

  // Slide 2 now has its own unique image seeded via seed_objects_and_quantities.ts, so we don't touch it here anymore.
}

async function main() {
  await updateLessonDiagram('Objects and Quantities', false);
  await updateLessonDiagram('वस्तुएं और मात्राएं', true);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
