'use server';

import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { checkProStatus } from '@/lib/subscription';

export async function enrollInFreeCourse(courseId: string) {
  const session = await getUserSession();
  
  if (!session) {
    redirect('/login');
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { chapters: { include: { lessons: true } } }
  });

  if (!course) throw new Error('Course not found');
  const isPro = await checkProStatus(session.userId);

  if (course.pricingType !== 'FREE' && !isPro) {
    throw new Error('This course requires payment. Please use checkout.');
  }

  // Check if already enrolled
  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: session.userId,
        courseId: course.id
      }
    }
  });

  let redirectUrl = `/dashboard`;

  if (!existing) {
    // Find the first lesson to set as lastAccessed
    let firstLessonId = null;
    if (course.chapters.length > 0 && course.chapters[0].lessons.length > 0) {
      firstLessonId = course.chapters[0].lessons[0].id;
    }

    await prisma.enrollment.create({
      data: {
        userId: session.userId,
        courseId: course.id,
        lastAccessedLessonId: firstLessonId
      }
    });
    
    if (firstLessonId) {
      redirectUrl = `/lessons/${firstLessonId}`;
    }
  }

  revalidatePath('/dashboard');
  revalidatePath(`/courses/${courseId}`);
  redirect(redirectUrl);
}

export async function completeLesson(courseId: string, lessonId: string) {
  const session = await getUserSession();
  
  if (!session) {
    return { error: 'Unauthorized' };
  }

  // Find enrollment
  let enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.userId, courseId: courseId } }
  });

  if (!enrollment) {
    if (session.role === 'INSTRUCTOR' || session.role === 'SUPER_ADMIN') {
      enrollment = await prisma.enrollment.create({
        data: {
          userId: session.userId,
          courseId: courseId,
          progress: '{}'
        }
      });
    } else {
      return { error: 'Not enrolled' };
    }
  }

  // Parse progress
  let progressObj: Record<string, boolean> = {};
  try {
    progressObj = JSON.parse(enrollment.progress);
  } catch (e) {
    progressObj = {};
  }

  const alreadyCompleted = progressObj[lessonId] === true;
  progressObj[lessonId] = true;

  // Update enrollment
  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: { 
      progress: JSON.stringify(progressObj),
      lastAccessedLessonId: lessonId
    }
  });

  // Gamification & Analytics (only award points if first time completion)
  if (!alreadyCompleted) {
    // Advanced Gamification (XP, accurate Streaks, Achievements)
    const userProfile = await prisma.userProfile.findUnique({ where: { userId: session.userId } });
    
    if (userProfile) {
      const now = new Date();
      let newStreak = userProfile.streakDays;
      
      if (userProfile.lastActivityDate) {
        const lastDate = new Date(userProfile.lastActivityDate);
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const lastActivity = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
        
        const diffTime = Math.abs(today.getTime() - lastActivity.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }
      
      const updatedProfile = await prisma.userProfile.update({
        where: { userId: session.userId },
        data: { 
          globalLearningScore: { increment: 50 },
          streakDays: newStreak,
          lastActivityDate: now
        }
      });

      // Achievement: First Step (Completed 1 lesson)
      if (Object.keys(progressObj).length === 1) {
        const achievement = await prisma.achievement.findFirst({ where: { title: "First Step" } });
        if (achievement) {
          await prisma.userAchievement.upsert({
            where: { userId_achievementId: { userId: session.userId, achievementId: achievement.id } },
            update: {},
            create: { userId: session.userId, achievementId: achievement.id }
          });
        }
      }

      // Achievement: 7-Day Streak
      if (updatedProfile.streakDays === 7) {
        const achievement = await prisma.achievement.findFirst({ where: { title: "7-Day Streak" } });
        if (achievement) {
          await prisma.userAchievement.upsert({
            where: { userId_achievementId: { userId: session.userId, achievementId: achievement.id } },
            update: {},
            create: { userId: session.userId, achievementId: achievement.id }
          });
        }
      }
    }

    // Increment instructor analytics (completions)
    await prisma.course.update({
      where: { id: courseId },
      data: { completions: { increment: 1 } }
    });
  }

  revalidatePath('/dashboard');
  revalidatePath(`/courses/${courseId}`);
  return { success: true, xpEarned: alreadyCompleted ? 0 : 50 };
}

export async function updateStudentProfile(formData: FormData) {
  const session = await getUserSession();
  if (!session || session.role !== 'STUDENT') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const bio = formData.get('bio') as string;
  const avatarUrl = formData.get('avatarUrl') as string;

  await prisma.user.update({
    where: { id: session.userId },
    data: { name }
  });

  await prisma.userProfile.upsert({
    where: { userId: session.userId },
    update: { bio, avatarUrl },
    create: { userId: session.userId, bio, avatarUrl }
  });

  revalidatePath('/dashboard/settings');
  revalidatePath(`/profile/${session.userId}`);
}

export async function resetProgress(courseId: string) {
  const session = await getUserSession();
  if (!session) {
    return { error: 'Unauthorized' };
  }
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.userId, courseId: courseId } }
  });
  if (!enrollment) {
    return { error: 'Not enrolled' };
  }
  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: { 
      progress: '{}',
      lastAccessedLessonId: null
    }
  });
  revalidatePath('/dashboard');
  revalidatePath(`/courses/${courseId}`);
  return { success: true };
}
