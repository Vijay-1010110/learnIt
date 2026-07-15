'use server';

import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { stripe } from '@/lib/stripe';
import { revalidatePath } from 'next/cache';

export async function createSubscriptionSession() {
  const session = await getUserSession();
  if (!session || session.role !== 'STUDENT') {
    redirect('/login');
  }

  // Fallback to mock subscription if Stripe is not configured
  if (!stripe) {
    await processSubscriptionSuccess(session.userId, 'mock_sub_123', new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
    redirect(`/dashboard?subscribed=true`);
  }

  // Real Stripe Checkout logic for Subscriptions
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  
  // In a real app, you would create a Product and Price in the Stripe Dashboard
  // Here we use an inline price data for simplicity
  const checkoutSession = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          recurring: { interval: 'month' },
          product_data: {
            name: 'LearnIt Pro',
            description: 'Unlock all courses on the platform.',
          },
          unit_amount: 1500, // $15.00
        },
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${appUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/pro`,
    metadata: {
      userId: session.userId,
      type: 'PRO_SUBSCRIPTION'
    },
  });

  if (checkoutSession.url) {
    redirect(checkoutSession.url);
  } else {
    throw new Error('Failed to create Stripe session');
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
