/**
 * NAFDAC Greenbook integration service
 * Generates deterministic deep-links and performs minimal scraping as fallback
 */

import axios from 'axios';
import { GreenbookResult } from '../types';
import { logger } from './logger';
import * as cache from './cache';

const GREENBOOK_BASE_URL = 'https://greenbook.nafdac.gov.ng';
const SEARCH_ENDPOINT = `${GREENBOOK_BASE_URL}/Search`;

/**
 * Build a deep-link to NAFDAC Greenbook for a given query
 */
export function buildGreenbookLink(query: string): string {
  return `${SEARCH_ENDPOINT}?q=${encodeURIComponent(query)}`;
}

/**
 * Verify product via NAFDAC Greenbook
 * Uses cache and falls back to link-only mode if scraping fails
 */
export async function verifyViaGreenbook(
  query: string,
  regNo?: string
): Promise<GreenbookResult> {
  const cacheKey = `greenbook:${query}`;

  // Check cache first
  const cached = await cache.get<GreenbookResult>(cacheKey);
  if (cached) {
    logger.info('Greenbook cache hit', { query });
    return cached;
  }

  const link = buildGreenbookLink(regNo || query);

  // Attempt to fetch and parse (optional, graceful fallback)
  try {
    const response = await axios.get(link, { timeout: 8000 });
    const html = response.data;

    // Simple heuristic: check if "registered" or "not found" appears
    const isRegistered = html.toLowerCase().includes('nafdac reg');

    const result: GreenbookResult = {
      status: isRegistered ? 'registered' : 'not_found',
      title: regNo || query,
      regNo,
      link,
      lastChecked: new Date().toISOString(),
    };

    await cache.set(cacheKey, result);
    logger.info('Greenbook verified', { query, status: result.status });
    return result;
  } catch (error: any) {
    logger.warn('Greenbook fetch failed, returning link-only', {
      query,
      error: error.message,
    });

    // Fallback: return link-only result
    const fallback: GreenbookResult = {
      status: 'error',
      title: query,
      regNo,
      link,
      lastChecked: new Date().toISOString(),
    };

    return fallback;
  }
}
