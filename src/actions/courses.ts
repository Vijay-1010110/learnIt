'use server';
import { prisma } from '@/lib/prisma';

export async function getCourses(language: string = 'en') {
  try {
    const courses = await prisma.course.findMany({
      where: {
        language: language
      },
      include: {
        chapters: {
          include: {
            lessons: true
          }
        }
      }
    });
    return courses;
  } catch (error) {
    console.error('Error fetching courses:', error);
    return [];
  }
}

export async function getLesson(lessonId: string) {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId }
    });
    return lesson;
  } catch (error) {
    console.error('Error fetching lesson:', error);
    return null;
  }
}
