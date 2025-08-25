import Stripe from 'stripe';
import { logger } from '../utils/logger';

const stripe = new Stripe('your-secret-key', { apiVersion: '2020-08-27' });

export const paymentService = {
  async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      logger.info('Payment intent created', { paymentIntentId: paymentIntent.id });
      return paymentIntent;
    } catch (error) {
      logger.error('Error creating payment intent', { error });
      throw error;
    }
  }
};