import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function getSlide1Config(lang: string) {
  const isHi = lang === 'hi';
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "0 80 400 300",
    variables: [
      { id: "time", value: 0, min: 0, max: 100 }
    ],
    tools: [
      { id: "play", type: "PLAYBACK", label: isHi ? "चलाएं (Play)" : "Play", targetVariableId: "time", speed: 1, autoPlay: true, hidden: true } as any
    ],
    objects: [
      {
        id: "candle",
        assetType: "sprite_sequence",
        assetUrl: "/assets/sequnced_animations/candle_states.svg",
        metaDataUrl: "/assets/sequnced_animations/candle_states.json",
        baseX: 130, baseY: 150, baseScale: 0.4, baseColor: "#fff"
      },
      {
        id: "flame",
        assetType: "sprite_sequence",
        assetUrl: "/assets/sequnced_animations/candle_flames.svg",
        metaDataUrl: "/assets/sequnced_animations/candle_flames.json",
        baseX: 130, baseY: 152, baseScale: 0.2, baseColor: "#fff",
        customProps: { blendMode: "screen" },
        bindings: [
          { property: "frame", expression: "floor((time / 8) % 4)" }
        ]
      },
      {
        id: "clock_face",
        assetType: "custom_svg",
        assetUrl: "/assets/images/clock_face.svg",
        baseX: 250, baseY: 80, baseScale: 1.2, baseColor: "#fff"
      },
      {
        id: "clock_hand",
        assetType: "custom_svg",
        assetUrl: "/assets/images/clock_hand.svg",
        metaDataUrl: "/assets/images/clock_hand.json",
        baseX: 250, baseY: 80, baseScale: 1.2, baseColor: "#fff",
        customProps: { cx: 50, cy: 50 },
        bindings: [
          { property: "rotation", expression: "time * 3.6" } // 1 rotation over 100 ticks
        ]
      }
    ],
    quiz: {
      question: isHi ? "समय के साथ क्या बदल रहा है? (What is changing over time?)" : "What is changing over time?",
      type: "CHECKBOXES",
      options: [
        { id: "candle", text: isHi ? "मोमबत्ती की ऊंचाई (The height of the candle)" : "The height of the candle", isCorrect: false, explanation: isHi ? "नहीं! इस दृश्य में मोमबत्ती पिघल नहीं रही है, केवल लौ फड़फड़ा रही है।" : "Actually, the candle's height isn't changing in this specific scene!" },
        { id: "clock", text: isHi ? "घड़ी की सुइयां (The clock hands)" : "The clock hands", isCorrect: true, explanation: isHi ? "हाँ! घड़ी की सुइयां समय के साथ घूमती हैं।" : "Yes! The clock hands rotate over time." },
        { id: "desk", text: isHi ? "अदृश्य डेस्क (The invisible desk)" : "The invisible desk", isCorrect: false, explanation: isHi ? "डेस्क स्थिर है, यह इस दृश्य में नहीं बदल रही है।" : "The desk is static, it's not changing in this scene." }
      ]
    }
  };
}

function getL1S2Config(lang: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "bg",
        assetType: "custom_svg",
        assetUrl: "/assets/images/questions_world.svg",
        baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff"
      }
    ]
  };
}

function getL1S3Config(lang: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "bg",
        assetType: "custom_svg",
        assetUrl: "/assets/images/math_language.svg",
        baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff"
      }
    ]
  };
}

function getL2S1Config(lang: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "bg",
        assetType: "custom_svg",
        assetUrl: "/assets/images/physical_objects.svg",
        baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff"
      }
    ]
  };
}

function getL2S2Config(lang: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "bg",
        assetType: "custom_svg",
        assetUrl: "/assets/images/measurable_properties.svg",
        baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff"
      }
    ]
  };
}

function getL3S1Config(lang: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "600px" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "bg",
        assetType: "custom_svg",
        assetUrl: "/assets/images/growing_math.svg",
        baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff"
      }
    ]
  };
}

async function main() {
  console.log("Seeding Chapter 1 slides...");
  
  // Find English course
  const enCourse = await prisma.course.findFirst({ where: { title: "Mathematical Foundations" } });
  // Find Hindi course
  const hiCourse = await prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } });
  
  const courses = [enCourse, hiCourse].filter(c => c !== null);

  for (const course of courses) {
    if (!course) continue;
    
    console.log(`Processing course ${course.id}...`);

    const chapter1 = await prisma.chapter.findFirst({
      where: { courseId: course.id },
      orderBy: { order: 'asc' }
    });

    if (!chapter1) {
      console.log(`Chapter 1 not found for course ${course.id}`);
      continue;
    }

    const lessons = await prisma.lesson.findMany({
      where: { chapterId: chapter1.id },
      orderBy: { order: 'asc' }
    });

    if (lessons.length === 0) continue;

    // Delete existing slides to prevent duplicates
    for (const lesson of lessons) {
      await prisma.slide.deleteMany({ where: { lessonId: lesson.id } });
    }

    const isHi = course.language === 'hi';

    // LESSON 1
    const l1 = lessons[0];
    await prisma.slide.createMany({
      data: [
        {
          lessonId: l1.id,
          order: 1,
          title: isHi ? "हम गणित क्यों सीख रहे हैं? (Why Are We Learning Mathematics?)" : "Why Are We Learning Mathematics?",
          content: isHi 
            ? "गणित सीखने से पहले, आइए एक सरल प्रश्न का उत्तर दें।\n\nगणित क्यों मौजूद है?\n\nगणित का आविष्कार याद रखने के लिए अमूर्त नियमों (abstract rules) के एक समूह के रूप में नहीं किया गया था। इसका निर्माण प्राचीन विचारकों द्वारा एक मौलिक मानवीय आवश्यकता से किया गया था: अपने आसपास की दुनिया को समझने, मापने और भविष्यवाणी करने के लिए।"
            : "Before learning mathematics, let's answer one simple question.\n\nWhy does mathematics exist?\n\nMathematics was not invented as a set of abstract rules to be memorized. It was forged by early thinkers out of a fundamental human need: to understand, measure, and predict the physical world.",
          sandboxConfigJson: JSON.stringify(getSlide1Config(course.language)),
          difficultyLevel: 1,
          isSkippable: false,
          isPreview: true
        },
        {
          lessonId: l1.id,
          order: 2,
          title: isHi ? "सवालों से भरी दुनिया (A World Full of Questions)" : "A World Full of Questions",
          content: isHi
            ? "दुनिया लगातार बदल रही है।\nचीजें चलती हैं।\nचीजें बढ़ती हैं।\nचीजें समय के साथ बदलती हैं।\n\nस्वाभाविक रूप से, लोगों ने सवाल पूछना शुरू कर दिया।\nकितनी दूर? कितनी तेज़? कितना? कितनी देर?"
            : "The world is constantly changing.\nThings move.\nThings grow.\nThings change with time.\n\nNaturally, people started asking questions.\nHow far? How fast? How much? How long?",
          sandboxConfigJson: JSON.stringify(getL1S2Config(course.language)),
          difficultyLevel: 1,
          isSkippable: false,
          isPreview: true
        },
        {
          lessonId: l1.id,
          order: 3,
          title: isHi ? "गणित (Mathematics)" : "Mathematics",
          content: isHi
            ? "इन सवालों का सटीक उत्तर देने के लिए, इंसानों को एक सटीक भाषा की आवश्यकता थी।\n\nवह भाषा गणित बन गई।\n\nगणित हमें अपने आसपास की दुनिया को मापने, तुलना करने, वर्णन करने और भविष्यवाणी करने में मदद करता है। इसलिए गणित मौजूद है।"
            : "To answer these questions accurately, humans needed a precise language.\n\nThat language became mathematics.\n\nMathematics helps us measure, compare, describe, and predict the world around us. That's why mathematics exists.",
          sandboxConfigJson: JSON.stringify(getL1S3Config(course.language)),
          difficultyLevel: 1,
          isSkippable: false,
          isPreview: true
        }
      ]
    });

    // LESSON 2
    if (lessons.length > 1) {
      const l2 = lessons[1];
      await prisma.slide.createMany({
        data: [
          {
            lessonId: l2.id,
            order: 1,
            title: isHi ? "क्या गणित वस्तुओं का अध्ययन करता है? (Does Mathematics Study Objects?)" : "Does Mathematics Study Objects?",
            content: isHi
              ? "इन वस्तुओं पर विचार करें। एक साइकिल। एक पेड़। एक व्यक्ति।\n\nक्या गणित स्वयं इन वस्तुओं का अध्ययन करता है? वास्तव में नहीं।"
              : "Consider these objects. A bicycle. A tree. A person.\n\nDoes mathematics study these objects themselves? Not exactly.",
            sandboxConfigJson: JSON.stringify(getL2S1Config(course.language)),
            difficultyLevel: 1,
            isSkippable: false,
            isPreview: true
          },
          {
            lessonId: l2.id,
            order: 2,
            title: isHi ? "यह उनके गुणों का अध्ययन करता है (It Studies Their Properties)" : "It Studies Their Properties",
            content: isHi
              ? "इसके बजाय, गणित इन चीजों का अध्ययन करता है:\n* ऊंचाई (Height)\n* गति (Speed)\n* दूरी (Distance)\n* समय (Time)\n* द्रव्यमान (Mass)\n* तापमान (Temperature)\n\nये मापने योग्य मात्राएँ (measurable quantities) हैं।"
              : "Instead, mathematics studies things like:\n* Height\n* Speed\n* Distance\n* Time\n* Mass\n* Temperature\n\nThese are measurable quantities.",
            sandboxConfigJson: JSON.stringify(getL2S2Config(course.language)),
            difficultyLevel: 1,
            isSkippable: false,
            isPreview: true
          }
        ]
      });
    }

    // LESSON 3
    if (lessons.length > 2) {
      const l3 = lessons[2];
      await prisma.slide.createMany({
        data: [
          {
            lessonId: l3.id,
            order: 1,
            title: isHi ? "नए सवाल नए गणित का निर्माण करते हैं (New Questions Create New Mathematics)" : "New Questions Create New Mathematics",
            content: isHi
              ? "जैसे-जैसे इंसानों ने दुनिया का पता लगाया, वे नए सवाल पूछते गए।\n\nजब भी मौजूदा गणित पर्याप्त नहीं था, नए विचारों का निर्माण किया गया। इसलिए गणित हजारों वर्षों तक बढ़ता रहा है।"
              : "As humans explored the world, they kept asking new questions.\n\nWhenever existing mathematics wasn't enough, new ideas were created. That's why mathematics has continued to grow for thousands of years.",
            sandboxConfigJson: JSON.stringify(getL3S1Config(course.language)),
            difficultyLevel: 1,
            isSkippable: false,
            isPreview: true
          }
        ]
      });
    }
  }

  console.log("Slides seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
