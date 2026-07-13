'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createCourse(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;

  if (!title || !description) return { error: 'Missing fields' };

  const course = await prisma.course.create({
    data: { title, description }
  });

  revalidatePath('/admin/courses');
  redirect(`/admin/courses/${course.id}`);
}

export async function createChapter(courseId: string, formData: FormData) {
  const title = formData.get('title') as string;
  const order = parseInt(formData.get('order') as string, 10) || 0;

  if (!title) return { error: 'Missing fields' };

  const chapter = await prisma.chapter.create({
    data: { title, order, courseId }
  });

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}/chapters/${chapter.id}`);
}

export async function createLesson(chapterId: string, courseId: string, formData: FormData) {
  const title = formData.get('title') as string;
  const order = parseInt(formData.get('order') as string, 10) || 0;

  if (!title) return { error: 'Missing fields' };

  // Default empty sandbox config
  const defaultConfig = JSON.stringify({
    playgroundType: '2D_MATH',
    graphType: 'SINE',
    variables: [],
    tools: []
  });

  const lesson = await prisma.lesson.create({
    data: { 
      title, 
      order, 
      chapterId,
      content: '## New Slide\n\nAdd markdown theory here.',
      sandboxConfigJson: defaultConfig
    }
  });

  revalidatePath(`/admin/courses/${courseId}/chapters/${chapterId}`);
  redirect(`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${lesson.id}`);
}

export async function updateLessonContent(lessonId: string, courseId: string, chapterId: string, formData: FormData) {
  const content = formData.get('content') as string;
  const sandboxConfigJson = formData.get('sandboxConfigJson') as string;

  try {
    // Validate JSON before saving
    JSON.parse(sandboxConfigJson);
  } catch (e) {
    return { error: 'Invalid JSON configuration.' };
  }

  await prisma.lesson.update({
    where: { id: lessonId },
    data: { content, sandboxConfigJson }
  });

  revalidatePath(`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`);
  // Also revalidate the public route
  revalidatePath(`/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`);
  
  return { success: true };
}
