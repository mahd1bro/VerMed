/**
 * Health check route
 */

import { FastifyInstance } from 'fastify';
import { healthCheck } from '../services/database';

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get('/health', async () => {
    const dbHealthy = await healthCheck();
    return {
      status: dbHealthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      database: dbHealthy ? 'connected' : 'disconnected',
    };
  });
}
