/**
 * Async storage cache service
 * Handles versioned caching of verification results
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import ENV from '../config/env';
import { ProductLookup } from '../types';

const CACHE_KEY_PREFIX = `@MedVerifyNG:${ENV.CACHE_VERSION}:`;
const RECENT_KEY = `${CACHE_KEY_PREFIX}recent`;

/**
 * Save a single product lookup to cache
 */
export async function cacheProductLookup(
  lookup: ProductLookup
): Promise<void> {
  try {
    const key = `${CACHE_KEY_PREFIX}product:${lookup.id}`;
    await AsyncStorage.setItem(key, JSON.stringify(lookup));
  } catch (error) {
    console.error('Cache write error:', error);
  }
}

/**
 * Retrieve a cached product lookup by ID
 */
export async function getCachedProductLookup(
  id: string
): Promise<ProductLookup | null> {
  try {
    const key = `${CACHE_KEY_PREFIX}product:${id}`;
    const json = await AsyncStorage.getItem(key);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Cache read error:', error);
    return null;
  }
}

/**
 * Save recent lookups list (last 20)
 */
export async function saveRecentLookups(
  lookups: ProductLookup[]
): Promise<void> {
  try {
    const limited = lookups.slice(0, 20);
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(limited));
  } catch (error) {
    console.error('Recent save error:', error);
  }
}

/**
 * Get recent lookups list
 */
export async function getRecentLookups(): Promise<ProductLookup[]> {
  try {
    const json = await AsyncStorage.getItem(RECENT_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Recent read error:', error);
    return [];
  }
}

/**
 * Clear all cached data
 */
export async function clearCache(): Promise<void> {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const appKeys = keys.filter(k => k.startsWith(CACHE_KEY_PREFIX));
    await AsyncStorage.multiRemove(appKeys);
  } catch (error) {
    console.error('Cache clear error:', error);
  }
}
