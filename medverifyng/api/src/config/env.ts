/**
 * Environment configuration for API server
 */

import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  DATABASE_URL:
    process.env.DATABASE_URL ||
    'postgresql://medverify:dev_password_change_in_prod@localhost:5432/medverifyng',
  CACHE_TTL_HOURS: parseInt(process.env.CACHE_TTL_HOURS || '24', 10),
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
};
