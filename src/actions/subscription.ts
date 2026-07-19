'use server';

import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getPaymentGateway } from '@/services/payment';
import { revalidatePath } from 'next/cache';

export async function createSubscriptionSession() {
  const session = await getUserSession();
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  // Fallback to mock subscription if Stripe is not configured
  if (!process.env.STRIPE_SECRET_KEY) {
    await processSubscriptionSuccess(session.userId, 'mock_sub_123', new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
    redirect(`/dashboard?subscribed=true`);
  }

  const gateway = getPaymentGateway();
  const url = await gateway.createSubscription(session.userId, 'inline_price');
  
  if (url) {
    redirect(url);
  } else {
    throw new Error('Failed to create session');
  }
}

export async function processSubscriptionSuccess(userId: string, subscriptionId: string, currentPeriodEnd: Date) {
  await prisma.userProfile.upsert({
    where: { userId },
    update: {
      subscriptionStatus: 'ACTIVE',
      stripeSubscriptionId: subscriptionId,
      currentPeriodEnd
    },
    create: {
      userId,
      subscriptionStatus: 'ACTIVE',
      stripeSubscriptionId: subscriptionId,
      currentPeriodEnd
    }
  });

  revalidatePath('/dashboard');
  revalidatePath('/courses');
  // Note: we can't revalidate every course page easily by ID here, 
  // so we might need a layout level revalidation or tag-based revalidation in the future.
}
