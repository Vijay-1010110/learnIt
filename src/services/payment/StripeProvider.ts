import { stripe } from '@/lib/stripe';
import { PaymentGateway, PaymentWebhookEvent } from './PaymentGateway';

export class StripeProvider implements PaymentGateway {
  private appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  async createCourseCheckout(userId: string, courseId: string, amount: number, authorId: string): Promise<string> {
    if (!stripe) throw new Error('Stripe is not configured');

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Course Unlock',
            },
            unit_amount: Math.round(amount * 100), // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${this.appUrl}/dashboard?payment=success`,
      cancel_url: `${this.appUrl}/checkout/${courseId}`,
      metadata: {
        userId,
        courseId,
        authorId,
        type: 'COURSE_PURCHASE'
      },
    });

    if (!session.url) throw new Error('Failed to create Stripe session');
    return session.url;
  }

  async createSubscription(userId: string, priceId: string): Promise<string> {
    if (!stripe) throw new Error('Stripe is not configured');

    const session = await stripe.checkout.sessions.create({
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
      success_url: `${this.appUrl}/dashboard?subscription=success`,
      cancel_url: `${this.appUrl}/pro`,
      metadata: {
        userId,
        type: 'PRO_SUBSCRIPTION'
      },
    });

    if (!session.url) throw new Error('Failed to create Stripe session');
    return session.url;
  }

  async handleWebhook(payload: string, signature: string): Promise<PaymentWebhookEvent> {
    if (!stripe) throw new Error('Stripe is not configured');
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    
    if (!webhookSecret) {
      throw new Error('Webhook secret missing');
    }

    const event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      
      if (session.metadata?.type === 'PRO_SUBSCRIPTION') {
        return {
          type: 'SUBSCRIPTION_CREATED',
          data: {
            userId: session.metadata.userId,
            subscriptionId: session.subscription as string,
          }
        };
      } else if (session.metadata?.type === 'COURSE_PURCHASE') {
        return {
          type: 'COURSE_PURCHASE',
          data: {
            userId: session.metadata.userId,
            courseId: session.metadata.courseId,
            authorId: session.metadata.authorId,
            amount: session.amount_total ? session.amount_total / 100 : 0,
          }
        };
      }
    }

    return { type: 'UNKNOWN', data: {} };
  }
}
