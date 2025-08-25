import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2020-08-27'
});

export const createCharge = async (amount: number, currency: string, source: string, description: string) => {
  try {
    const charge = await stripe.charges.create({
      amount,
      currency,
      source,
      description
    });
    return charge;
  } catch (error) {
    console.error('Payment failed:', error);
    throw new Error('Payment processing failed');
  }
};
