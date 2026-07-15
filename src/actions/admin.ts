'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getUserSession } from '@/lib/auth';

export async function createCourse(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;

  if (!title || !description) throw new Error('Missing fields');

  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') {
    throw new Error('Only Instructors can author courses.');
  }

  const course = await prisma.course.create({
    data: { 
      title, 
      description,
      authorId: session.userId,
      status: 'DRAFT', // Default new courses to DRAFT in local repo
    }
  });

  revalidatePath('/admin/courses');
  redirect(`/admin/courses/${course.id}`);
}

export async function createChapter(courseId: string, formData: FormData) {
  const title = formData.get('title') as string;
  const order = parseInt(formData.get('order') as string, 10) || 0;

  if (!title) throw new Error('Missing fields');

  const chapter = await prisma.chapter.create({
    data: { title, order, courseId }
  });

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}/chapters/${chapter.id}`);
}

export async function createLesson(chapterId: string, courseId: string, formData: FormData) {
  const title = formData.get('title') as string;
  const order = parseInt(formData.get('order') as string, 10) || 0;

  if (!title) throw new Error('Missing fields');

  // Default 3D Sandbox config for demonstration
  const defaultConfig = JSON.stringify({
    playgroundType: '3D_MATH',
    variables: [
      { id: 't', value: 0, min: 0, max: 10, step: 0.1 }
    ],
    functions3d: [
      { id: 'f1', expr: 'sin(x - t) + cos(y - t)', color: '#0070f3', opacity: 0.8 }
    ],
    points3d: [
      { id: 'p1', xExpr: 'cos(t)*2', yExpr: 'sin(t)*2', zExpr: 't/2', color: '#ff0000', label: 'P(t)' }
    ],
    vectors3d: [
      { id: 'v1', startX: '0', startY: '0', startZ: '0', endX: 'cos(t)*2', endY: 'sin(t)*2', endZ: 't/2', color: '#16a34a', label: 'v(t)' }
    ],
    tools: []
  });

  const lesson = await prisma.lesson.create({
    data: { 
      title, 
      order, 
      chapterId
    }
  });

  await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      title: 'Introduction',
      order: 0,
      content: '## New Slide\n\nAdd markdown theory here.',
      sandboxConfigJson: defaultConfig
    }
  });

  revalidatePath(`/admin/courses/${courseId}/chapters/${chapterId}`);
  redirect(`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${lesson.id}`);
}

export async function updateLessonContent(lessonId: string, courseId: string, chapterId: string, prevState: any, formData: FormData) {
  const content = formData.get('content') as string;
  const sandboxConfigJson = formData.get('sandboxConfigJson') as string;

  try {
    // Validate JSON before saving
    JSON.parse(sandboxConfigJson);
  } catch (e) {
    return { error: 'Invalid JSON configuration.' };
  }

  const slide = await prisma.slide.findFirst({ where: { lessonId: lessonId }, orderBy: { order: 'asc' } });
  if (slide) {
    await prisma.slide.update({
      where: { id: slide.id },
      data: { content, sandboxConfigJson }
    });
  }

  revalidatePath(`/admin/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`);
  // Also revalidate the public route
  revalidatePath(`/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`);
  
  return { success: true };
}

export async function pushCourseToPublic(courseId: string) {
  const session = await getUserSession();
  if (!session) throw new Error('Unauthorized');

  // Verify course ownership
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course || course.authorId !== session.userId) {
    throw new Error('You do not own this course');
  }

  // Create Publish Request
  await prisma.publishRequest.create({
    data: {
      courseId,
      requestedById: session.userId,
      status: 'PENDING'
    }
  });

  // Update course status to IN_REVIEW
  await prisma.course.update({
    where: { id: courseId },
    data: { status: 'IN_REVIEW' }
  });

  revalidatePath(`/admin/courses/${courseId}`);
  redirect(`/admin/courses/${courseId}`);
}

export async function approvePublishRequest(requestId: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'SUPER_ADMIN') throw new Error('Unauthorized');

  const request = await prisma.publishRequest.findUnique({ where: { id: requestId } });
  if (!request) throw new Error('Not found');

  // Approve request
  await prisma.publishRequest.update({
    where: { id: requestId },
    data: { status: 'APPROVED' }
  });

  // Make course PUBLIC
  await prisma.course.update({
    where: { id: request.courseId },
    data: { status: 'PUBLISHED' }
  });

  revalidatePath('/admin/requests');
}

export async function rejectPublishRequest(requestId: string, comments: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'SUPER_ADMIN') throw new Error('Unauthorized');

  const request = await prisma.publishRequest.findUnique({ where: { id: requestId } });
  if (!request) throw new Error('Not found');

  // Reject request
  await prisma.publishRequest.update({
    where: { id: requestId },
    data: { status: 'REJECTED', comments }
  });

  // Send course back to DRAFT
  await prisma.course.update({
    where: { id: request.courseId },
    data: { status: 'DRAFT' }
  });

  revalidatePath('/admin/requests');
}

export async function saveAdminNotes(courseId: string, formData: FormData) {
  const notes = formData.get('notes') as string;
  
  await prisma.course.update({
    where: { id: courseId },
    data: { adminNotes: notes }
  });

  revalidatePath(`/admin/courses/${courseId}`);
}

export async function saveTodoList(courseId: string, formData: FormData) {
  const todoList = formData.get('todoList') as string;
  
  try {
    JSON.parse(todoList);
  } catch (e) {
    throw new Error('Invalid JSON for todo list');
  }

  await prisma.course.update({
    where: { id: courseId },
    data: { todoList }
  });

  revalidatePath(`/admin/courses/${courseId}`);
}

export async function logAdminAction(courseId: string, action: string, details: string = '') {
  const session = await getUserSession();
  if (!session) return; // Silent fail if no session

  await prisma.courseLog.create({
    data: {
      courseId,
      userId: session.userId,
      action,
      details
    }
  });
}

export async function approveInstructorApplication(applicationId: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'SUPER_ADMIN') throw new Error('Unauthorized');

  const application = await prisma.instructorApplication.findUnique({
    where: { id: applicationId },
    include: { user: true }
  });
  if (!application) throw new Error('Not found');

  // Mark as approved
  await prisma.instructorApplication.update({
    where: { id: applicationId },
    data: { status: 'APPROVED' }
  });

  // Provision an Instructor account using their Student email and passwordHash
  await prisma.instructor.upsert({
    where: { email: application.user.email },
    update: {},
    create: {
      email: application.user.email,
      passwordHash: application.user.passwordHash,
      name: application.user.name + ' (Instructor)'
    }
  });

  revalidatePath('/admin/requests');
}

export async function rejectInstructorApplication(applicationId: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'SUPER_ADMIN') throw new Error('Unauthorized');

  await prisma.instructorApplication.update({
    where: { id: applicationId },
    data: { status: 'REJECTED' }
  });

  revalidatePath('/admin/requests');
}


export async function updateMyTaskStatus(taskId: string, newStatus: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'INSTRUCTOR') throw new Error('Unauthorized');

  // Verify the task belongs to this instructor
  const task = await prisma.adminTask.findUnique({ where: { id: taskId } });
  if (!task || task.assignedToId !== session.userId) throw new Error('Not found or unauthorized');

  await prisma.adminTask.update({
    where: { id: taskId },
    data: { status: newStatus }
  });

  revalidatePath('/admin/tasks');
  return { success: true };
}

export async function saveCourseMetadata(courseId: string, formData: FormData) {
  const session = await getUserSession();
  if (!session || (session.role !== 'INSTRUCTOR' && session.role !== 'SUPER_ADMIN')) {
    throw new Error('Unauthorized');
  }

  const metadata = formData.get('metadata') as string;
  
  // Validate JSON
  try {
    JSON.parse(metadata);
  } catch (e) {
    throw new Error('Invalid JSON format');
  }

  await prisma.course.update({
    where: { id: courseId },
    data: { metadata }
  });

  revalidatePath(`/admin/courses/${courseId}`);
}
