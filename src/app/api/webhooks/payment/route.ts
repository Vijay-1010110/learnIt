import { NextResponse } from 'next/server';
import { getPaymentGateway } from '@/services/payment';
import { processPaymentSuccess } from '@/actions/payment';

export async function POST(req: Request) {
  try {
    const payload = await req.text();
    // Use x-signature for generic webhook, fallback to stripe-signature if testing locally
    const signature = req.headers.get('stripe-signature') || req.headers.get('x-signature') as string;
    
    if (!signature) {
      return new NextResponse('Webhook signature missing', { status: 400 });
    }

    const gateway = getPaymentGateway();
    const event = await gateway.handleWebhook(payload, signature);

    if (event.type === 'COURSE_PURCHASE' && event.data.courseId && event.data.userId && event.data.authorId) {
      // Process the ledger and enrollment
      await processPaymentSuccess(
        event.data.courseId, 
        event.data.userId, 
        event.data.amount || 0, 
        event.data.authorId
      );
    } else if (event.type === 'SUBSCRIPTION_CREATED' && event.data.userId && event.data.subscriptionId) {
      // Default to 30 days if we don't query the full subscription object
      const currentPeriodEnd = new Date();
      currentPeriodEnd.setDate(currentPeriodEnd.getDate() + 30);

      const { processSubscriptionSuccess } = await import('@/actions/subscription');
      await processSubscriptionSuccess(
        event.data.userId, 
        event.data.subscriptionId, 
        currentPeriodEnd
      );
    }

    return new NextResponse('OK', { status: 200 });
  } catch (err: any) {
    console.error('Webhook Error:', err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }
}
