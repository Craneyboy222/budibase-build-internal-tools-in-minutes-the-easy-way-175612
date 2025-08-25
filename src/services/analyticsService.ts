import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { Analytics } from '../utils/analytics';

export const analyticsService = {
  trackEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventName, properties } = req.body;
      Analytics.trackEvent(eventName, properties);
      res.status(200).json({ message: 'Event tracked successfully' });
    } catch (error) {
      logger.error('Error tracking event', { error });
      next(error);
    }
  }
};