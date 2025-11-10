/**
 * In-memory and file-based caching with TTL
 */

import fs from 'fs/promises';
import path from 'path';
import { ENV } from '../config/env';

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<any>>();
const CACHE_DIR = path.join(__dirname, '../../.cache');

/**
 * Initialize cache directory
 */
export async function initCache(): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
  } catch (error) {
    console.error('Cache init error:', error);
  }
}

/**
 * Get cached value from memory first, then file
 */
export async function get<T>(key: string): Promise<T | null> {
  // Check memory cache
  const memEntry = memoryCache.get(key);
  if (memEntry && memEntry.expiresAt > Date.now()) {
    return memEntry.value;
  }

  // Check file cache
  try {
    const filePath = path.join(CACHE_DIR, `${key}.json`);
    const data = await fs.readFile(filePath, 'utf-8');
    const entry: CacheEntry<T> = JSON.parse(data);

    if (entry.expiresAt > Date.now()) {
      // Restore to memory
      memoryCache.set(key, entry);
      return entry.value;
    } else {
      // Expired, delete file
      await fs.unlink(filePath).catch(() => {});
    }
  } catch {
    // File not found or parse error
  }

  return null;
}

/**
 * Set cache value in memory and file
 */
export async function set<T>(key: string, value: T, ttlHours?: number): Promise<void> {
  const ttl = (ttlHours || ENV.CACHE_TTL_HOURS) * 60 * 60 * 1000;
  const entry: CacheEntry<T> = {
    value,
    expiresAt: Date.now() + ttl,
  };

  memoryCache.set(key, entry);

  try {
    const filePath = path.join(CACHE_DIR, `${key}.json`);
    await fs.writeFile(filePath, JSON.stringify(entry), 'utf-8');
  } catch (error) {
    console.error('Cache write error:', error);
  }
}

/**
 * Clear all cache
 */
export async function clear(): Promise<void> {
  memoryCache.clear();
  try {
    const files = await fs.readdir(CACHE_DIR);
    await Promise.all(files.map(file => fs.unlink(path.join(CACHE_DIR, file))));
  } catch (error) {
    console.error('Cache clear error:', error);
  }
}
