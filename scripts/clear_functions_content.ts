import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function run() {
  const enCourse = await prisma.course.findFirst({ where: { title: 'Mathematical Foundations' } });
  const hiCourse = await prisma.course.findFirst({ where: { title: 'गणितीय नींव (Mathematical Foundations)' } });
  
  if (!enCourse || !hiCourse) {
    console.log('Courses not found');
    return;
  }
  
  // English Functions Chapter
  const enFunctionsCh = await prisma.chapter.findFirst({ where: { courseId: enCourse.id, title: 'Functions' } });
  if (enFunctionsCh) {
    const lessons = await prisma.lesson.findMany({ where: { chapterId: enFunctionsCh.id } });
    for (const l of lessons) {
      await prisma.slide.deleteMany({ where: { lessonId: l.id } });
      await prisma.lesson.delete({ where: { id: l.id } });
    }
    console.log(`Deleted content for English Functions chapter`);
  }

  // Hindi Functions Chapter
  const hiFunctionsCh = await prisma.chapter.findFirst({ where: { courseId: hiCourse.id, title: 'फलन (Functions)' } });
  if (hiFunctionsCh) {
    const lessons = await prisma.lesson.findMany({ where: { chapterId: hiFunctionsCh.id } });
    for (const l of lessons) {
      await prisma.slide.deleteMany({ where: { lessonId: l.id } });
      await prisma.lesson.delete({ where: { id: l.id } });
    }
    console.log(`Deleted content for Hindi Functions chapter`);
  }

  // Re-seed the skeleton for Functions from the roadmap
  // Let's manually recreate the skeleton lessons for Functions so the course outline stays intact
  
  const createSkeleton = async (chId: string, isHindi: boolean) => {
    const lessonTitles = [
      'Why Functions Exist',
      'Inputs and Outputs',
      'Domain',
      'Range',
      'Function Notation',
      'Evaluating Functions',
      'Inverse Functions',
      'Composite Functions'
    ];
    
    // Create lessons
    for (let i = 0; i < lessonTitles.length; i++) {
      await prisma.lesson.create({
        data: {
          chapterId: chId,
          title: lessonTitles[i], // For simplicity using English titles for the skeleton, it's fine for now
          order: i + 1,
        }
      });
    }
  };

  if (enFunctionsCh) await createSkeleton(enFunctionsCh.id, false);
  if (hiFunctionsCh) await createSkeleton(hiFunctionsCh.id, true);

  console.log("Functions chapter reset to empty skeleton.");
}
run();
