import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

function getPlaceholderConfig(text: string) {
  return {
    schemaVersion: 2,
    playgroundType: "MARKDOWN",
    layout: { width: "100%" },
    content: `### Visual Direction\n\n${text}`
  };
}

function formatText(text: string) {
  // Replace fractions with LaTeX
  let formatted = text.replace(/\b(\d+)\/(\d+)\b/g, '$\\dfrac{$1}{$2}$');
  // Replace symbols and equations
  formatted = formatted
    .replace(/√(\d+)/g, '$\\sqrt{$1}$')
    .replace(/π/g, '$\\pi$')
    .replace(/φ/g, '$\\phi$')
    .replace(/∞/g, '$\\infty$')
    .replace(/\|x\|/g, '$|x|$')
    .replace(/\|-5\|/g, '$|-5|$')
    .replace(/\|5\.00 - 5\.04\| = 0\.04/g, '$|5.00 - 5.04| = 0.04$')
    .replace(/3 \+ 2 = 5/g, '$3 + 2 = 5$');
    
  // Add paragraph spacing for English and Hindi
  formatted = formatted
    .replace(/\.\s+([A-Z])/g, '.\n\n$1')
    .replace(/।\s+([A-Z\u0900-\u097F])/g, '।\n\n$1');

  return formatted;
}

function getLesson1Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l1_s1_shepherd.svg',
    '/assets/images/ch2/ch2_l1_s2_abstraction.svg',
    '/assets/images/ch2/ch2_l1_s3_concept.svg',
    '/assets/images/ch2/ch2_l1_s4_logic.svg',
    '/assets/images/ch2/ch2_l1_s5_everywhere.svg',
    '/assets/images/ch2/ch2_l1_s6_limits.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l1_s${slideIndex+1}`,
          assetType: "custom_svg",
          assetUrl: svgMap[slideIndex],
          baseScale: 1,
          baseX: 0,
          baseY: 0,
          baseColor: "#fff",
          bindings: []
        }
      ]
    };
  }
  return getPlaceholderConfig(text);
}

function getLesson2Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l2_s1_debt.svg',
    '/assets/images/ch2/ch2_l2_s2_coins.svg',
    '/assets/images/ch2/ch2_l2_s3_numberline.svg',
    '/assets/images/ch2/ch2_l2_s4_opposites.svg',
    '/assets/images/ch2/ch2_l2_s5_belowzero.svg',
    '/assets/images/ch2/ch2_l2_s6_slice.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l2_s${slideIndex+1}`,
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
    '/assets/images/ch2/ch2_l3_s1_between.svg',
    '/assets/images/ch2/ch2_l3_s2_ratio.svg',
    '/assets/images/ch2/ch2_l3_s3_zooming.svg',
    '/assets/images/ch2/ch2_l3_s4_precision.svg',
    '/assets/images/ch2/ch2_l3_s5_square.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l3_s${slideIndex+1}`,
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

function getLesson4Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l4_s1_diagonal.svg',
    '/assets/images/ch2/ch2_l4_s2_compare.svg',
    '/assets/images/ch2/ch2_l4_s3_gaps.svg',
    '/assets/images/ch2/ch2_l4_s4_universe.svg',
    '/assets/images/ch2/ch2_l4_s5_venn.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l4_s${slideIndex+1}`,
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

function getLesson5Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l5_s1_sorting.svg',
    '/assets/images/ch2/ch2_l5_s2_nested.svg',
    '/assets/images/ch2/ch2_l5_s3_halves.svg',
    '/assets/images/ch2/ch2_l5_s4_slider.svg',
    '/assets/images/ch2/ch2_l5_s5_arrows.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l5_s${slideIndex+1}`,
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

function getLesson6Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l6_s1_gas.svg',
    '/assets/images/ch2/ch2_l6_s2_operator.svg',
    '/assets/images/ch2/ch2_l6_s3_laser.svg',
    '/assets/images/ch2/ch2_l6_s4_rocket.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l6_s${slideIndex+1}`,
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

function getLesson7Config(slideIndex: number, text: string) {
  const svgMap = [
    '/assets/images/ch2/ch2_l7_s1_plus_one.svg',
    '/assets/images/ch2/ch2_l7_s2_figure_eight.svg',
    '/assets/images/ch2/ch2_l7_s3_two_panels.svg',
    '/assets/images/ch2/ch2_l7_s4_orbit.svg',
    '/assets/images/ch2/ch2_l7_s5_morph_x.svg'
  ];
  if (slideIndex < svgMap.length) {
    return {
      schemaVersion: 2,
      playgroundType: "SVG_SCENE",
      layout: { width: "100%" },
      viewBox: "-50 -50 500 500",
      objects: [
        {
          id: `ch2_l7_s${slideIndex+1}`,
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
  const contentPath = path.join(__dirname, 'ch2_content.txt');
  if (!fs.existsSync(contentPath)) {
    console.error("ch2_content.txt not found");
    return;
  }
  const content = fs.readFileSync(contentPath, 'utf8');
  
  const enCourse = await prisma.course.findFirst({ where: { title: "Mathematical Foundations" } });
  const hiCourse = await prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } });

  const courses = [enCourse, hiCourse].filter(c => c !== null);

  for (const course of courses) {
    if (!course) continue;
    
    console.log(`Processing course ${course.language}...`);
    const isHi = course.language === 'hi';

    const chapters = await prisma.chapter.findMany({
      where: { courseId: course.id },
      orderBy: { order: 'asc' }
    });

    if (chapters.length < 2) continue;
    const chapter2 = chapters[1];

    // Update chapter title
    await prisma.chapter.update({
      where: { id: chapter2.id },
      data: { title: isHi ? "नंबर क्या है? (What is a number?)" : "What is a number?" }
    });

    // Delete existing lessons for Chapter 2
    await prisma.lesson.deleteMany({ where: { chapterId: chapter2.id } });

    // Parse the file
    const lines = content.split('\n');
    let currentLesson: any = null;
    let currentSlide: any = null;
    
    const lessons: any[] = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      if (line.startsWith('Lesson ')) {
        const titleMatch = line.match(/Lesson \d+: (.+)/);
        if (titleMatch) {
          const rawTitle = titleMatch[1];
          let enTitle = rawTitle;
          let hiTitle = rawTitle;
          const parenMatch = rawTitle.match(/(.+) \((.+)\)/);
          if (parenMatch) {
             enTitle = parenMatch[1].trim();
             hiTitle = `${parenMatch[2].trim()} (${enTitle})`;
          }
          currentLesson = {
            title: isHi ? hiTitle : enTitle,
            slides: []
          };
          lessons.push(currentLesson);
        }
      } else if (line.startsWith('Slide ')) {
         const titleMatch = line.match(/Slide \d+: (.+)/);
         if (titleMatch && currentLesson) {
           currentSlide = {
             title: titleMatch[1],
             content: '',
             visual: ''
           };
           currentLesson.slides.push(currentSlide);
         }
      } else if (line.startsWith('English: ') && currentSlide) {
         const hiIndex = line.indexOf(' Hindi: ');
         if (hiIndex !== -1) {
           const enContent = line.substring('English: '.length, hiIndex).trim();
           const hiContent = line.substring(hiIndex + ' Hindi: '.length).trim();
           currentSlide.content = isHi ? hiContent : enContent;
         } else {
           currentSlide.content = line.substring('English: '.length).trim();
         }
      } else if (line.startsWith('🎬 VISUAL DIRECTION:') && currentSlide) {
         currentSlide.visual = line.substring('🎬 VISUAL DIRECTION:'.length).trim();
      }
    }

    // Insert into database
    for (let i = 0; i < lessons.length; i++) {
       const lesson = lessons[i];
       const dbLesson = await prisma.lesson.create({
         data: {
           title: lesson.title,
           order: i + 1,
           chapterId: chapter2.id
         }
       });
       
       for (let j = 0; j < lesson.slides.length; j++) {
         const slide = lesson.slides[j];
         await prisma.slide.create({
           data: {
             lessonId: dbLesson.id,
             order: j + 1,
             title: slide.title,
             content: formatText(slide.content),
             sandboxConfigJson: JSON.stringify(
               i === 0 ? getLesson1Config(j, slide.visual) : 
               i === 1 ? getLesson2Config(j, slide.visual) : 
               i === 2 ? getLesson3Config(j, slide.visual) : 
               i === 3 ? getLesson4Config(j, slide.visual) : 
               i === 4 ? getLesson5Config(j, slide.visual) : 
               i === 5 ? getLesson6Config(j, slide.visual) : 
               i === 6 ? getLesson7Config(j, slide.visual) : 
               getPlaceholderConfig(slide.visual)
             ),
             isPreview: true, 
           }
         });
       }
       console.log(`Created Lesson: ${lesson.title} with ${lesson.slides.length} slides.`);
    }
  }
}

main().catch(console.error);
