/**
 * Product search route
 */

import { FastifyInstance } from 'fastify';
import { searchProducts } from '../services/database';
import { normalizeQuery } from '../services/normalize';
import { SearchCandidate } from '../types';
import { logger } from '../services/logger';

export default async function searchRoutes(fastify: FastifyInstance) {
  fastify.get<{ Querystring: { q: string } }>('/search', async (request, reply) => {
    const { q } = request.query;

    if (!q || q.trim().length < 2) {
      return reply.code(400).send({ error: 'Query too short. Minimum 2 characters.' });
    }

    const normalized = normalizeQuery(q);
    logger.info('Search request', { query: q, normalized });

    try {
      const rows = await searchProducts(normalized);
      const candidates: SearchCandidate[] = rows.map(row => ({
        id: row.id,
        name: row.name,
        regNo: row.reg_no,
        manufacturer: row.manufacturer,
      }));

      return { candidates };
    } catch (error: any) {
      logger.error('Search error', { error: error.message });
      return reply.code(500).send({ error: 'Search failed. Please try again.' });
    }
  });
}
