/**
 * API client with typed requests, error handling, retries, and timeouts
 */

import axios, { AxiosError, AxiosInstance } from 'axios';
import ENV from '../config/env';
import {
  ProductLookup,
  SearchCandidate,
  ApiError,
  VerificationStatus,
} from '../types';
import { isOnline } from './network';

const client: AxiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Map axios errors to user-friendly messages
 */
function mapError(error: AxiosError): ApiError {
  if (error.code === 'ECONNABORTED') {
    return {
      message: 'Request timed out. Please check your connection and try again.',
      code: 'TIMEOUT',
      retry: true,
    };
  }
  if (error.response) {
    const status = error.response.status;
    if (status >= 500) {
      return {
        message: 'Server error. Please try again later.',
        code: 'SERVER_ERROR',
        retry: true,
      };
    }
    return {
      message:
        (error.response.data as any)?.message || 'An error occurred.',
      code: 'API_ERROR',
      retry: false,
    };
  }
  return {
    message: 'Network error. Please check your connection.',
    code: 'NETWORK_ERROR',
    retry: true,
  };
}

/**
 * Retry wrapper with exponential backoff
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  retries = ENV.MAX_RETRIES
): Promise<T> {
  let lastError: any;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < retries) {
        const delay = Math.pow(2, i) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
}

/**
 * Search for products by name or registration number
 */
export async function searchProducts(
  query: string
): Promise<SearchCandidate[]> {
  const online = await isOnline();
  if (!online) {
    throw new Error('You are offline. Please connect and try again.');
  }

  try {
    const response = await withRetry(() =>
      client.get<{ candidates: SearchCandidate[] }>('/search', {
        params: { q: query },
      })
    );
    return response.data.candidates || [];
  } catch (error) {
    throw mapError(error as AxiosError);
  }
}

/**
 * Verify a product by barcode, regNo, or name
 */
export async function verifyProduct(params: {
  barcode?: string;
  regNo?: string;
  name?: string;
}): Promise<ProductLookup> {
  const online = await isOnline();
  if (!online) {
    throw new Error('You are offline. Please connect to verify.');
  }

  try {
    const response = await withRetry(() =>
      client.post<ProductLookup>('/verify', params)
    );
    return response.data;
  } catch (error) {
    throw mapError(error as AxiosError);
  }
}

/**
 * Health check
 */
export async function healthCheck(): Promise<{ status: string }> {
  const response = await client.get<{ status: string }>('/health');
  return response.data;
}
