import NodeCache from 'node-cache';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number = 3600): void {
  try {
    cache.set(key, value, ttl);
    console.log(`Cache set for key: ${key}`);
  } catch (error) {
    console.error(`Error setting cache for key: ${key}`, error);
  }
}

export function getCache(key: string): any {
  try {
    const value = cache.get(key);
    if (value) {
      console.log(`Cache hit for key: ${key}`);
      return value;
    } else {
      console.log(`Cache miss for key: ${key}`);
      return null;
    }
  } catch (error) {
    console.error(`Error retrieving cache for key: ${key}`, error);
    return null;
  }
}

export function delCache(key: string): void {
  try {
    cache.del(key);
    console.log(`Cache deleted for key: ${key}`);
  } catch (error) {
    console.error(`Error deleting cache for key: ${key}`, error);
  }
}