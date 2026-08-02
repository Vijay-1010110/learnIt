import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function run() {
  const enCourse = await prisma.course.findFirst({ where: { title: 'Mathematical Foundations' } });
  const hiCourse = await prisma.course.findFirst({ where: { title: 'गणितीय नींव (Mathematical Foundations)' } });
  
  if (!enCourse || !hiCourse) {
    console.log('Courses not found');
    return;
  }
  
  const courses = [
    { db: enCourse, isHindi: false },
    { db: hiCourse, isHindi: true }
  ];

  const curriculum = [
    {
      title: "Algebraic Expressions",
      hiTitle: "बीजीय व्यंजक (Algebraic Expressions)",
      lessons: [
        "Simplification",
        "Expanding Expressions",
        "Factoring Expressions",
        "Polynomial Operations",
        "Fractions & Rational Expressions"
      ]
    },
    {
      title: "Equations",
      hiTitle: "समीकरण (Equations)",
      lessons: [
        "Why Equations Exist",
        "Solving Linear Equations",
        "Multi-Step Equations",
        "Quadratic Equations",
        "Introduction to Solution Sets"
      ]
    },
    {
      title: "Systems of Equations",
      hiTitle: "समीकरणों की प्रणालियाँ (Systems of Equations)",
      lessons: [
        "Why Systems Exist",
        "Graphical Solution",
        "Substitution",
        "Elimination",
        "Applications"
      ]
    },
    {
      title: "Functions",
      hiTitle: "फलन (Functions)",
      lessons: [
        "Why Functions Exist",
        "Inputs and Outputs",
        "Domain",
        "Range",
        "Function Notation",
        "Evaluating Functions",
        "Inverse Functions",
        "Composite Functions"
      ]
    },
    {
      title: "Coordinate Geometry",
      hiTitle: "निर्देशांक ज्यामिति (Coordinate Geometry)",
      lessons: [
        "Cartesian Plane",
        "Coordinates",
        "Distance Formula",
        "Midpoint Formula",
        "Lines",
        "Slope",
        "Intercepts",
        "Equations of Lines"
      ]
    },
    {
      title: "Graphs of Functions",
      hiTitle: "फलनों के ग्राफ (Graphs of Functions)",
      lessons: [
        "Visualizing Functions",
        "Linear Functions",
        "Quadratic Functions",
        "Polynomial Functions",
        "Rational Functions",
        "Transformations"
      ]
    },
    {
      title: "Trigonometry Basics",
      hiTitle: "त्रिकोणमिति की मूल बातें (Trigonometry Basics)",
      lessons: [
        "Angles",
        "Radians vs Degrees",
        "Right Triangles",
        "Sine, Cosine, Tangent",
        "Unit Circle",
        "Trigonometric Graphs",
        "Trigonometric Identities"
      ]
    },
    {
      title: "Exponential and Logarithmic Functions",
      hiTitle: "घातांकीय और लघुगणकीय फलन (Exponential and Logarithmic Functions)",
      lessons: [
        "Exponential Growth",
        "The Number e",
        "Logarithms",
        "Natural Logarithms",
        "Properties of Logarithms",
        "Solving Exponential Equations"
      ]
    },
    {
      title: "Mathematical Thinking",
      hiTitle: "गणितीय सोच (Mathematical Thinking)",
      lessons: []
    }
  ];

  for (const c of courses) {
    console.log(`\nProcessing ${c.isHindi ? 'Hindi' : 'English'} Course...`);
    
    // Delete existing chapters 4 and above
    const oldChapters = await prisma.chapter.findMany({
      where: {
        courseId: c.db.id,
        order: { gte: 4 }
      }
    });

    for (const ch of oldChapters) {
      const lessons = await prisma.lesson.findMany({ where: { chapterId: ch.id } });
      for (const l of lessons) {
        await prisma.slide.deleteMany({ where: { lessonId: l.id } });
        await prisma.lesson.delete({ where: { id: l.id } });
      }
      await prisma.chapter.delete({ where: { id: ch.id } });
      console.log(`Deleted old chapter: ${ch.title}`);
    }

    // Insert new curriculum
    let currentOrder = 4;
    for (const chData of curriculum) {
      const chapterTitle = c.isHindi ? chData.hiTitle : chData.title;
      
      const newChapter = await prisma.chapter.create({
        data: {
          courseId: c.db.id,
          title: chapterTitle,
          order: currentOrder,
        }
      });

      console.log(`Created Chapter ${currentOrder}: ${chapterTitle}`);

      for (let i = 0; i < chData.lessons.length; i++) {
        // We will just use the English lesson titles for both courses until translation is provided
        const lessonTitle = chData.lessons[i];
        
        await prisma.lesson.create({
          data: {
            chapterId: newChapter.id,
            title: lessonTitle,
            order: i + 1,
          }
        });
      }
      currentOrder++;
    }
  }

  // Print final output for English
  const finalChapters = await prisma.chapter.findMany({ 
    where: { courseId: enCourse.id }, 
    orderBy: { order: 'asc' }, 
    include: { lessons: { orderBy: { order: 'asc' } } } 
  });
  
  let out = '\n=== Final Curriculum Tree (English) ===\n';
  finalChapters.forEach(ch => {
    out += `\nChapter ${ch.order}: ${ch.title}\n`;
    ch.lessons.forEach(l => {
      out += `  - Lesson ${l.order}: ${l.title}\n`;
    });
  });
  console.log(out);

}

run().catch(e => console.error(e));
