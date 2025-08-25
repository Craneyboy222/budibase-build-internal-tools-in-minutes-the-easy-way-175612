import Redis from 'ioredis';
import { logger } from '../utils/logger';

const redis = new Redis();

export const cacheService = {
  async get(key: string) {
    try {
      const value = await redis.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      logger.error('Error getting cache', { error });
      throw error;
    }
  },
  async set(key: string, value: any, ttl: number) {
    try {
      await redis.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      logger.error('Error setting cache', { error });
      throw error;
    }
  }
};