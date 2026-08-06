import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

function parseContent(content: string) {
  const lessons = [];
  const lessonBlocks = content.split('## Lesson ').slice(1);

  for (const block of lessonBlocks) {
    const lines = block.split('\n');
    const titleMatch = lines[0].match(/^\d+:\s*✅\s*(.+)/) || lines[0].match(/^\d+:\s*(.+)/);
    const title = titleMatch ? titleMatch[1].trim() : lines[0].trim();
    
    const slides = [];
    const slideBlocks = block.split('### Slide ').slice(1);
    
    for (const slideBlock of slideBlocks) {
      const slideLines = slideBlock.split('\n');
      const slideTitle = slideLines[0].trim().replace(/^\d+:\s*/, '');
      
      const visualMatch = slideBlock.match(/> 🎬 \*\*VISUAL DIRECTION:\*\*\n> ([\s\S]*?)\n\n/);
      const visual = visualMatch ? visualMatch[1].trim() : '';

      const hiStart = slideBlock.indexOf('*(HI:');
      let hiEnd = slideBlock.indexOf('*(Hindi Placeholder)*');
      // Some Hindi translations don't use the placeholder at the end, they just end.
      // But in Chapter 4, wait, let's look at the end of the Hindi block.
      // Actually, looking at ch4_content.txt, there is NO *(Hindi Placeholder)* !
      // Wait, there isn't? Let me check how it ends. It just ends, or is followed by `---`.
      // Let's modify the parsing to split by `*(HI:` and `---`.

      // Let's write a robust parser for this specific format.
      let contentEn = slideBlock;
      let contentHi = "";

      if (hiStart !== -1) {
        const hiStartEndLine = slideBlock.indexOf('\n', hiStart);
        contentHi = slideBlock.substring(hiStartEndLine + 1).trim();
        contentEn = slideBlock.substring(slideLines[0].length, hiStart).trim();
      } else {
        contentEn = slideBlock.substring(slideLines[0].length).trim();
      }

      // Strip visuals from EN
      const extractCleanText = (text: string) => {
        let clean = text;
        const visualMarkers = ['> 🎬', '> ≡ƒÄ¼', '<div class="interactive-playground">', '<div class="interactive-visual">'];
        
        let earliestMarker = -1;
        for (const marker of visualMarkers) {
          const idx = clean.indexOf(marker);
          if (idx !== -1 && (earliestMarker === -1 || idx < earliestMarker)) {
            earliestMarker = idx;
          }
        }
        
        if (earliestMarker !== -1) {
          clean = clean.substring(0, earliestMarker).trim();
        }
        return clean;
      };

      contentEn = extractCleanText(contentEn);
      if (contentHi) {
        contentHi = extractCleanText(contentHi);
      }

      slides.push({
        title: slideTitle,
        content: contentEn,
        contentHi: contentHi,
        visual: ''
      });
      if (slides.length === 1 && lessons.length === 0) {
        console.log("SLIDE BLOCK IS:", slideBlock);
      }
    }
    
    lessons.push({ title, slides });
  }
  return lessons;
}

function formatText(text: string) {
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n\n');
}

function getPlaceholderConfig(text: string) {
  return {
    schemaVersion: 2,
    playgroundType: "SVG_SCENE",
    layout: { width: "100%" },
    viewBox: "-50 -50 500 500",
    objects: [
      {
        id: "placeholder_text",
        assetType: "text",
        text: text.substring(0, 50) + "...",
        baseScale: 1,
        baseX: 0,
        baseY: 0,
        color: "#94a3b8"
      }
    ]
  };
}

function getLesson1Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch4/ch4_l1_s1_pairs.svg',
    '/assets/images/ch4/ch4_l1_s2_car.svg',
    '/assets/images/ch4/ch4_l1_s3_rule.svg',
    '/assets/images/ch4/ch4_l1_s4_mystery.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "0 0 800 400",
      objects: [
        {
          id: `ch4_l1_s${slideIndex+1}`,
          assetType: "custom_svg",
          assetUrl: svgMap[slideIndex],
          baseScale: 1,
          baseX: 0,
          baseY: 0,
        }
      ]
    };
  }
  return getPlaceholderConfig(text);
}

function getLesson2Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch4/ch4_l2_s1_vending.svg',
    null, // Slide 2 doesn't have an SVG listed in plan? Ah, Slide 2 is "Flow Diagram" -> wait, I skipped l2_s2 in SVG creation? Let me check task.md. Yes, skipped. I'll just use a placeholder for it, or use ch4_l1_s3_rule since it's the exact same "Input -> Rule -> Output".
    '/assets/images/ch4/ch4_l2_s3_earnings.svg',
    '/assets/images/ch4/ch4_l2_s4_indep.svg',
    '/assets/images/ch4/ch4_l2_s5_dep.svg',
    '/assets/images/ch4/ch4_l2_s6_shorthand.svg'
  ];
  if (slideIndex < svgMap.length) {
    const url = svgMap[slideIndex] || '/assets/images/ch4/ch4_l1_s3_rule.svg';
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "0 0 800 400",
      objects: [
        {
          id: `ch4_l2_s${slideIndex+1}`,
          assetType: "custom_svg",
          assetUrl: url,
          baseScale: 1,
          baseX: 0,
          baseY: 0,
        }
      ]
    };
  }
  return getPlaceholderConfig(text);
}

function getLesson3Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch4/ch4_l3_s1_whiteboard.svg',
    '/assets/images/ch4/ch4_l3_s2_fx.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "0 0 800 400",
      objects: [
        {
          id: `ch4_l3_s${slideIndex+1}`,
          assetType: "custom_svg",
          assetUrl: svgMap[slideIndex],
          baseScale: 1,
          baseX: 0,
          baseY: 0,
        }
      ]
    };
  }
  
  if (slideIndex === 2) {
    // Lesson 3 Slide 3: Function Machine (Doubling / Squaring)
    return {
      schemaVersion: 4,
      playgroundType: 'FUNCTION_MACHINE',
      machineType: 'BASIC',
      inputLabel: 'Input',
      outputLabel: 'Output',
      ruleLabel: 'Rule',
      variables: [
        { id: 'rule_type', value: 'double' },
        { id: 'input_val', value: 3 }
      ],
      tools: [
        {
          id: 'rule_selector',
          type: 'DROPDOWN',
          label: 'Select Rule:',
          targetVariableId: 'rule_type',
          options: [
            { label: 'Doubling (x * 2)', value: 'double' },
            { label: 'Squaring (x^2)', value: 'square' }
          ]
        },
        {
          id: 'input_slider',
          type: 'SLIDER',
          label: 'Input Value',
          targetVariableId: 'input_val'
        }
      ]
    };
  }
  
  return getPlaceholderConfig(text);
}

function getLesson4Config(slideIndex: number, text: string) {
  if (slideIndex === 0) {
    // Lesson 4 Slide 1: Growing Circle Area
    return {
      schemaVersion: 4,
      playgroundType: 'FUNCTION_MACHINE',
      machineType: 'GROWING_CIRCLE',
      variables: [
        { id: 'radius', value: 5, min: 1, max: 10 }
      ],
      tools: [
        {
          id: 'radius_slider',
          type: 'SLIDER',
          label: 'Radius (Input)',
          targetVariableId: 'radius'
        }
      ]
    };
  }
  if (slideIndex === 1) {
    // Lesson 4 Slide 2: Drag & Drop Subject Metaphors
    return {
      schemaVersion: 4,
      playgroundType: 'FUNCTION_MACHINE',
      machineType: 'DRAG_DROP',
      variables: [
        { id: 'active_domain', value: 'none' }
      ],
      tools: [
        {
          id: 'physics_btn',
          type: 'BUTTON',
          label: 'Physics',
          targetVariableId: 'active_domain',
          actionExpr: "'physics'"
        },
        {
          id: 'econ_btn',
          type: 'BUTTON',
          label: 'Economics',
          targetVariableId: 'active_domain',
          actionExpr: "'economics'"
        },
        {
          id: 'prog_btn',
          type: 'BUTTON',
          label: 'Programming',
          targetVariableId: 'active_domain',
          actionExpr: "'programming'"
        }
      ]
    };
  }
  if (slideIndex === 2) {
    // Lesson 4 Slide 3: Reverse Engineering Mode
    return {
      schemaVersion: 4,
      playgroundType: 'FUNCTION_MACHINE',
      machineType: 'REVERSIBLE',
      variables: [
        { id: 'reverse_mode', value: false }
      ],
      tools: [
        {
          id: 'reverse_toggle',
          type: 'TOGGLE',
          label: 'Reverse Engineering Mode',
          targetVariableId: 'reverse_mode'
        }
      ]
    };
  }

  return getPlaceholderConfig(text);
}

async function main() {
  const CONTENT_FILE = path.join(__dirname, 'ch4_content.txt');
  if (!fs.existsSync(CONTENT_FILE)) {
    console.error("ch4_content.txt not found");
    return;
  }
  const content = fs.readFileSync(CONTENT_FILE, 'utf8');
  
  const enCourse = await prisma.course.findFirst({ where: { language: 'en' } });
  const hiCourse = await prisma.course.findFirst({ where: { language: 'hi' } });

  if (!enCourse || !hiCourse) {
    console.error("Courses not found.");
    return;
  }

  // Get or Create Chapter 4
  let enChapter = await prisma.chapter.findFirst({ where: { courseId: enCourse.id, order: 4 } });
  if (!enChapter) {
    enChapter = await prisma.chapter.create({
      data: { courseId: enCourse.id, title: "Functions", order: 4 }
    });
  }

  let hiChapter = await prisma.chapter.findFirst({ where: { courseId: hiCourse.id, order: 4 } });
  if (!hiChapter) {
    hiChapter = await prisma.chapter.create({
      data: { courseId: hiCourse.id, title: "फलन (Functions)", order: 4 }
    });
  }

  const parsedLessons = parseContent(content);

  for (let c = 0; c < 2; c++) {
    const isHindi = c === 1;
    const course = isHindi ? hiCourse : enCourse;
    const chapter = isHindi ? hiChapter : enChapter;

    console.log(`Processing course ${isHindi ? 'hi' : 'en'}...`);

    // Delete existing lessons for idempotency
    const existingLessons = await prisma.lesson.findMany({ where: { chapterId: chapter.id } });
    for (const l of existingLessons) {
       await prisma.slide.deleteMany({ where: { lessonId: l.id } });
       await prisma.lesson.delete({ where: { id: l.id } });
    }

    for (let i = 0; i < parsedLessons.length; i++) {
       const lesson = parsedLessons[i];
       
       let lessonTitle = lesson.title;
       if (isHindi) {
           if (i === 0) lessonTitle = "हमें फलनों की आवश्यकता क्यों है? (Why Do We Need Functions?)";
           else if (i === 1) lessonTitle = "निवेश और निर्गम (Inputs and Outputs)";
           else if (i === 2) lessonTitle = "फलन संकेतन (Function Notation)";
           else if (i === 3) lessonTitle = "द मास्टर की (The Master Key)";
       }

       const dbLesson = await prisma.lesson.create({
         data: {
           chapterId: chapter.id,
           title: lessonTitle,
           order: i + 1,
         }
       });

       for (let j = 0; j < lesson.slides.length; j++) {
         const slide = lesson.slides[j];
         let slideContent = isHindi ? slide.contentHi : slide.content;
         
         // Fallback if Hindi parsing failed
         if (isHindi && (!slideContent || slideContent.trim() === '')) {
             slideContent = slide.content;
         }

         await prisma.slide.create({
           data: {
             lessonId: dbLesson.id,
             order: j + 1,
             title: slide.title,
             content: formatText(slideContent),
             sandboxConfigJson: JSON.stringify(
               i === 0 ? getLesson1Config(j, slide.visual) : 
               i === 1 ? getLesson2Config(j, slide.visual) : 
               i === 2 ? getLesson3Config(j, slide.visual) : 
               i === 3 ? getLesson4Config(j, slide.visual) :
               getPlaceholderConfig(slide.visual)
             ),
             isPreview: true, 
           }
         });
       }
       console.log(`Created Lesson: ${lessonTitle} with ${lesson.slides.length} slides.`);
    }
  }
}

main().catch(console.error);
