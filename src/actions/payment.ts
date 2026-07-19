'use server';

import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getPaymentGateway } from '@/services/payment';
import { revalidatePath } from 'next/cache';

export async function createCheckoutSession(courseId: string) {
  const session = await getUserSession();
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course || course.pricingType !== 'PAID') {
    throw new Error('Course not available for purchase.');
  }

  // Fallback to mock checkout if Stripe is not configured
  if (!process.env.STRIPE_SECRET_KEY) {
    // Just simulate a successful purchase directly
    await processPaymentSuccess(courseId, session.userId, course.price, course.authorId);
    redirect(`/checkout/${courseId}/success`);
  }

  const gateway = getPaymentGateway();
  const url = await gateway.createCourseCheckout(session.userId, course.id, course.price, course.authorId);
  redirect(url);
}

// Internal function to handle database logic for a successful purchase
export async function processPaymentSuccess(courseId: string, userId: string, amount: number, authorId: string) {
  // Check if already enrolled to prevent duplicate ledgers
  const existing = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId, courseId } }
  });

  if (existing) return; // Already processed

  // 1. Create Transaction
  const transaction = await prisma.transaction.create({
    data: {
      userId,
      courseId,
      amount,
      status: 'COMPLETED',
    }
  });

  // 2. Revenue Split: 70% Instructor, 30% Platform
  const instructorCut = amount * 0.7;
  const platformCut = amount * 0.3;

  await prisma.ledger.create({
    data: {
      transactionId: transaction.id,
      recipientType: 'INSTRUCTOR',
      instructorId: authorId,
      amount: instructorCut,
      status: 'PAID'
    }
  });

  await prisma.ledger.create({
    data: {
      transactionId: transaction.id,
      recipientType: 'PLATFORM',
      amount: platformCut,
      status: 'PAID'
    }
  });

  // 3. Create Enrollment
  await prisma.enrollment.create({
    data: {
      userId,
      courseId,
      status: 'ACTIVE'
    }
  });

  revalidatePath(`/courses/${courseId}`);
  revalidatePath('/dashboard');
}
