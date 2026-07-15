import Stripe from 'stripe';

export const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      // @ts-ignore
      apiVersion: '2026-06-24.dahlia' as any, 
      typescript: true,
    }) 
  : null;
