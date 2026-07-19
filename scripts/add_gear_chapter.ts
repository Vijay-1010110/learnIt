import { prisma } from '../src/lib/prisma';

async function main() {
  console.log('Injecting Gear Ratio Chapter...');

  // Find the target course
  const course = await prisma.course.findFirst({
    where: {
      title: 'Interactive Mathematics & Physics'
    }
  });

  if (!course) {
    console.error('Course not found! Please run regular seed first.');
    return;
  }

  // Check if chapter already exists to avoid duplicates
  const existingChapter = await prisma.chapter.findFirst({
    where: {
      courseId: course.id,
      title: '4. Mechanical Systems'
    }
  });

  const sandboxConfig = {
    schemaVersion: 2,
    playgroundType: 'SVG_SCENE',
    viewBox: "-200 -150 400 300",
    variables: [
      { id: 't', value: 0, min: 0, max: 360 }
    ],
    tools: [
      { id: 't_play', type: 'PLAYBACK', targetVariableId: 't', label: 'Rotate Gears', speed: 1.0 },
      { id: 't_scrub', type: 'SLIDER', targetVariableId: 't', label: 'Manual Rotation' }
    ],
    objects: [
      {
        id: 'gear1',
        assetType: 'gear',
        baseX: -40,
        baseY: 0,
        baseScale: 1,
        baseColor: '#3b82f6',
        customProps: {
          totalRadius: 52,
          teethHeight: 8,
          numberOfTeeth: 12,
          teethColor: '#2563eb',
          gearColor: '#3b82f6',
          centerColor: '#0f172a',
          showLine: true,
          lineColor: '#ffffff',
          lineWidth: 2,
          lineLength: 40,
          lineAngle: 0
        },
        bindings: [
          { property: 'rotation', expression: 't' }
        ]
      },
      {
        id: 'gear2',
        assetType: 'gear',
        baseX: 40,
        baseY: 0,
        baseScale: 1,
        baseColor: '#10b981',
        customProps: {
          totalRadius: 36,
          teethHeight: 8,
          numberOfTeeth: 8,
          teethColor: '#059669',
          gearColor: '#10b981',
          centerColor: '#0f172a',
          showLine: true,
          lineColor: '#ffffff',
          lineWidth: 2,
          lineLength: 24,
          lineAngle: 157.5 // 157.5 + 22.5 offset = 180 (perfectly horizontal pointing left at t=0)
        },
        bindings: [
          { property: 'rotation', expression: '-t * (12/8) + 22.5' } // 22.5 degree offset for perfect meshing
        ]
      }
    ]
  };

  const slideContent = '## Procedural Gear Physics\n\nInstead of heavy math graphs or pre-baked videos, we are now rendering **Procedural SVG Gears**!\n\nThese gears are generated on the fly. The driving gear (blue, 12 teeth) is tied to the `t` variable. The driven gear (green, 8 teeth) is mathematically bound to rotate in the opposite direction at exactly $1.5\\times$ speed ($-t \\times \\frac{12}{8}$).\n\nBy tweaking the `angularOffset` by $22.5^\\circ$, the teeth interlock perfectly without needing expensive collision detection!';

  if (existingChapter) {
    console.log('Chapter already exists. Updating its slide config...');
    // Find the slide to update
    const slide = await prisma.slide.findFirst({
      where: {
        lesson: {
          chapterId: existingChapter.id
        }
      }
    });
    
    if (slide) {
      await prisma.slide.update({
        where: { id: slide.id },
        data: {
          content: slideContent,
          sandboxConfigJson: JSON.stringify(sandboxConfig)
        }
      });
      console.log('Successfully updated the Gear Ratio slide to use SVG_SCENE with Parametric Gears.');
    }
    return;
  }

  // Create the new Chapter
  const chapter = await prisma.chapter.create({
    data: {
      courseId: course.id,
      title: '4. Mechanical Systems',
      order: 4,
      lessons: {
        create: [
          {
            title: '1. Gear Ratios & Rotational Physics',
            order: 1,
            slides: {
              create: [
                {
                  title: 'Understanding Gear Ratios',
                  order: 1,
                  content: slideContent,
                  sandboxConfigJson: JSON.stringify(sandboxConfig)
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Successfully injected Chapter! ID:', chapter.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
