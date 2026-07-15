import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { processPaymentSuccess } from '@/actions/payment';

export async function POST(req: Request) {
  if (!stripe) {
    return new NextResponse('Stripe not configured', { status: 500 });
  }

  const payload = await req.text();
  const signature = req.headers.get('stripe-signature') as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return new NextResponse('Webhook secret missing', { status: 500 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any;
    
    // Extract metadata we injected during createCheckoutSession
    const courseId = session.metadata?.courseId;
    const userId = session.metadata?.userId;
    const authorId = session.metadata?.authorId;
    const amount = session.amount_total ? session.amount_total / 100 : 0; // Convert cents back to dollars

    if (courseId && userId && authorId) {
      // Process the ledger and enrollment
      await processPaymentSuccess(courseId, userId, amount, authorId);
    } else if (session.metadata?.type === 'PRO_SUBSCRIPTION') {
      const userId = session.metadata?.userId;
      const subscriptionId = session.subscription as string;
      
      // Default to 30 days if we don't query the full subscription object
      const currentPeriodEnd = new Date();
      currentPeriodEnd.setDate(currentPeriodEnd.getDate() + 30);

      const { processSubscriptionSuccess } = await import('@/actions/subscription');
      await processSubscriptionSuccess(userId, subscriptionId || 'manual_sync', currentPeriodEnd);
    }
  }

  return new NextResponse('OK', { status: 200 });
}
