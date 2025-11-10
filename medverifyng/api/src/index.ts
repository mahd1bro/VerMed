/**
 * Main API server entry point
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import { ENV } from './config/env';
import { logger } from './services/logger';
import { initCache } from './services/cache';
import healthRoutes from './routes/health';
import searchRoutes from './routes/search';
import verifyRoutes from './routes/verify';

const fastify = Fastify({
  logger: ENV.NODE_ENV === 'development',
});

async function start() {
  try {
    // Initialize cache
    await initCache();

    // Register CORS
    await fastify.register(cors, {
      origin: true, // Allow all origins for dev; restrict in production
    });

    // Register routes
    await fastify.register(healthRoutes);
    await fastify.register(searchRoutes);
    await fastify.register(verifyRoutes);

    // Start server
    await fastify.listen({ port: ENV.PORT, host: '0.0.0.0' });
    logger.info(`Server listening on port ${ENV.PORT}`);
  } catch (error: any) {
    logger.error('Server startup failed', { error: error.message });
    process.exit(1);
  }
}

start();
