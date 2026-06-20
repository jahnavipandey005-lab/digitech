import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: "2024-04-10" as any, // Using 'as any' to avoid TS errors on new stripe SDK versions
  typescript: true,
});
