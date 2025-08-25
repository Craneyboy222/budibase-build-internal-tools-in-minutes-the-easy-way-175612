import { Request, Response, NextFunction } from 'express';
import { cacheData, getCachedData } from '../services/cache';

export const apiCacheMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const cacheKey = `api:${req.originalUrl}`;
  const cachedResponse = await getCachedData(cacheKey);
  if (cachedResponse) {
    return res.json(cachedResponse);
  }

  res.sendResponse = res.json;
  res.json = (body: any) => {
    cacheData(cacheKey, body, 60 * 5); // Cache for 5 minutes
    res.sendResponse(body);
  };

  next();
};