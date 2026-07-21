import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    where: { title: 'The Language of Mathematics' },
    include: { chapters: { include: { lessons: { include: { slides: true } } } } },
    orderBy: { createdAt: 'desc' }
  });

  const course = courses[0];
  const slide = course.chapters[0].lessons[0].slides.find((s: any) => s.title === 'Observation Comes First');

  const newConfig = {
    schemaVersion: 2,
    playgroundType: 'SVG_SCENE',
    viewBox: '0 0 1000 600',
    variables: [
      { id: 'time', value: 0, min: 0, max: 100 }
    ],
    tools: [
      { 
        id: 't1', 
        type: 'PLAYBACK', 
        label: 'Play Challenge', 
        targetVariableId: 'time', 
        speed: 0.1,
        autoPlay: true,
        hidden: true
      }
    ],
    objects: [
      {
        id: 'room-bg',
        assetType: 'custom_svg',
        assetUrl: '/assets/environments/interiors/room_background.svg',
        baseX: 0,
        baseY: 0,
        baseScale: 1.0,
        baseColor: '#fff',
        bindings: []
      },
      {
        id: 'clock-face',
        assetType: 'custom_svg',
        assetUrl: '/assets/static/clock_face.svg',
        metaDataUrl: '/assets/static/clock_meta.json',
        baseX: 520,
        baseY: 200, // Centered high up on the wall between window (ends at 320) and bookshelf (starts at 720)
        baseScale: 1.8,
        baseColor: '#fff',
        bindings: []
      },
      {
        id: 'clock-hand',
        assetType: 'custom_svg',
        assetUrl: '/assets/static/clock_hand.svg',
        metaDataUrl: '/assets/static/clock_meta.json',
        baseX: 520,
        baseY: 200,
        baseScale: 1.8,
        baseColor: '#fff',
        bindings: [
          { property: 'rotation', expression: 'time * 3' }
        ]
      },
      {
        id: 'candle-sprite',
        assetType: 'sprite_sequence',
        assetUrl: '/assets/animations/candle_states.svg',
        metaDataUrl: '/assets/animations/candle_states.json',
        baseX: 450,
        baseY: 438, // Table reflection pool is at 510. Candle base sits at +72 from center. 510 - 72 = 438.
        baseScale: 0.25, // Much smaller, realistic size!
        baseColor: '#fff',
        bindings: [
          // Candle remains static at frame 0 (no melting)
          { property: 'frame', expression: '0' }
        ]
      },
      {
        id: 'flame-flicker',
        assetType: 'sprite_sequence',
        assetUrl: '/assets/animations/candle_flames.svg',
        metaDataUrl: '/assets/animations/candle_flames.json',
        baseX: 451, // Candle anchor dx=+4, scaled by 0.25 is +1. 450 + 1 = 451
        baseY: 356.75, // Candle tip is 438 - 40.75 = 397.25. Flame base offset is +40.5. 397.25 - 40.5 = 356.75
        baseScale: 0.25,
        baseColor: '#fff',
        bindings: [
          // Loop flame animation frames 0 through 9
          { property: 'frame', expression: 'floor(time * 2.5) % 10' }
        ]
      }
    ],
    layout: { width: '100%', float: 'none' }
  };

  await prisma.slide.update({
    where: { id: slide.id },
    data: {
      sandboxConfigJson: JSON.stringify(newConfig)
    }
  });

  console.log('Updated database with 10-frame flame tracking!');
}

main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
