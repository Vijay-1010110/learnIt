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
      const hiEnd = slideBlock.indexOf('*(Hindi Placeholder)*');
      let contentEn = slideBlock;
      let contentHi = "";

      if (hiStart !== -1 && hiEnd !== -1) {
        const hiStartEndLine = slideBlock.indexOf('\n', hiStart);
        
        let firstVisual = slideBlock.indexOf('> 🎬');
        if (firstVisual > hiStart) firstVisual = -1;
        
        contentEn = slideBlock.substring(slideLines[0].length, firstVisual !== -1 ? firstVisual : hiStart).trim();
        
        let secondVisual = slideBlock.indexOf('> 🎬', hiStart);
        if (secondVisual > hiEnd) secondVisual = -1;
        
        contentHi = slideBlock.substring(hiStartEndLine + 1, secondVisual !== -1 ? secondVisual : hiEnd).trim();
      } else {
        contentEn = slideBlock.substring(slideLines[0].length, slideBlock.indexOf('> 🎬') !== -1 ? slideBlock.indexOf('> 🎬') : undefined).trim();
      }

      slides.push({
        title: slideTitle,
        content: contentEn,
        contentHi: contentHi,
        visual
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
    '/assets/images/ch3/ch3_l1_s1_box.svg',
    '/assets/images/ch3/ch3_l1_s2_placeholder.svg',
    '/assets/images/ch3/ch3_l1_s3_metaphor.svg',
    '/assets/images/ch3/ch3_l1_s4_next.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch3_l1_s${slideIndex+1}`,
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
    '/assets/images/ch3/ch3_l2_s1_mix.svg',
    '/assets/images/ch3/ch3_l2_s2_expression.svg',
    '/assets/images/ch3/ch3_l2_s3_multiply.svg',
    '/assets/images/ch3/ch3_l2_s4_next.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch3_l2_s${slideIndex+1}`,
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

function getLesson3Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch3/ch3_l3_s1_affect.svg',
    '/assets/images/ch3/ch3_l3_s2_formula.svg',
    '/assets/images/ch3/ch3_l3_s3_conclusion.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch3_l3_s${slideIndex+1}`,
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

async function main() {
  const contentPath = path.join(__dirname, 'ch3_content.txt');
  if (!fs.existsSync(contentPath)) {
    console.error("ch3_content.txt not found");
    return;
  }
  const content = fs.readFileSync(contentPath, 'utf8');
  
  const enCourse = await prisma.course.findFirst({ where: { title: "Mathematical Foundations" } });
  const hiCourse = await prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } });

  if (!enCourse || !hiCourse) {
    console.error("Courses not found. Run seed_ch1.ts first.");
    return;
  }

  // Get or Create Chapter 3
  let enChapter = await prisma.chapter.findFirst({ where: { courseId: enCourse.id, order: 3 } });
  if (!enChapter) {
    enChapter = await prisma.chapter.create({
      data: { courseId: enCourse.id, title: "Variables", order: 3 }
    });
  }

  let hiChapter = await prisma.chapter.findFirst({ where: { courseId: hiCourse.id, order: 3 } });
  if (!hiChapter) {
    hiChapter = await prisma.chapter.create({
      data: { courseId: hiCourse.id, title: "चर (Variables)", order: 3 }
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
           if (i === 0) lessonTitle = "चर क्या है? (What Is a Variable?)";
           else if (i === 1) lessonTitle = "व्यंजकों में चर (Variables in Expressions)";
           else if (i === 2) lessonTitle = "चर संबंध बनाते हैं (Variables Build Relationships)";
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
