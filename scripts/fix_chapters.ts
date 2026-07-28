import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function run() {
  const enCourse = await prisma.course.findFirst({ where: { title: 'Mathematical Foundations' } });
  const hiCourse = await prisma.course.findFirst({ where: { title: 'गणितीय नींव (Mathematical Foundations)' } });
  
  if (!enCourse || !hiCourse) {
    console.log('Courses not found');
    return;
  }
  
  // Fix order for English course
  const enFunctionsCh = await prisma.chapter.findFirst({ where: { courseId: enCourse.id, title: 'Functions' } });
  if (enFunctionsCh) {
    await prisma.chapter.update({
      where: { id: enFunctionsCh.id },
      data: { order: 5 }
    });
  }

  // Fix order for Hindi course
  const hiFunctionsCh = await prisma.chapter.findFirst({ where: { courseId: hiCourse.id, title: 'फलन (Functions)' } });
  if (hiFunctionsCh) {
    await prisma.chapter.update({
      where: { id: hiFunctionsCh.id },
      data: { order: 5 }
    });
  }

  const chapters = await prisma.chapter.findMany({ 
    where: { courseId: enCourse.id }, 
    orderBy: { order: 'asc' }, 
    include: { lessons: { orderBy: { order: 'asc' } } } 
  });
  
  let out = '';
  chapters.forEach(ch => {
    out += `\nChapter ${ch.order}: ${ch.title}\n`;
    ch.lessons.forEach(l => {
      out += `  - Lesson ${l.order}: ${l.title}\n`;
    });
  });
  console.log(out);
}
run();
