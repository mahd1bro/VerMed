/**
 * Environment configuration loader
 * Centralizes all environment variables with safe defaults
 */

import Constants from 'expo-constants';

const ENV = {
  API_BASE_URL:
    Constants.expoConfig?.extra?.API_BASE_URL ||
    process.env.API_BASE_URL ||
    'http://localhost:3000',
  DEFAULT_LANGUAGE: process.env.DEFAULT_LANGUAGE || 'en',
  ENABLE_ANALYTICS: process.env.ENABLE_ANALYTICS === 'true',
  REQUEST_TIMEOUT: 12000, // 12 seconds
  MAX_RETRIES: 2,
  CACHE_VERSION: 'v1',
};

export default ENV;
