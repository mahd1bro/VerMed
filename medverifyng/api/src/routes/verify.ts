/**
 * Product verification route
 */

import { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import {
  getProductByRegNo,
  getProductByBarcode,
  saveVerificationLookup,
} from '../services/database';
import { normalizeQuery, extractRegNo, isBarcode } from '../services/normalize';
import { verifyViaGreenbook } from '../services/greenbook';
import { ProductLookup, InputType } from '../types';
import { logger } from '../services/logger';

interface VerifyRequest {
  barcode?: string;
  regNo?: string;
  name?: string;
}

export default async function verifyRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: VerifyRequest }>('/verify', async (request, reply) => {
    const { barcode, regNo, name } = request.body;

    if (!barcode && !regNo && !name) {
      return reply.code(400).send({ error: 'At least one of barcode, regNo, or name is required.' });
    }

    let inputType: InputType = 'manual';
    let inputValue = '';
    let normalizedQuery = '';
    let detectedRegNo: string | undefined;

    // Determine input type and normalize
    if (barcode) {
      inputType = 'barcode';
      inputValue = barcode;
      normalizedQuery = barcode;

      // Check local DB
      const product = await getProductByBarcode(barcode);
      if (product) {
        detectedRegNo = product.reg_no;
      }
    } else if (regNo) {
      inputType = 'manual';
      inputValue = regNo;
      normalizedQuery = normalizeQuery(regNo);
      detectedRegNo = regNo;
    } else if (name) {
      inputType = 'manual';
      inputValue = name;
      normalizedQuery = normalizeQuery(name);

      // Try to extract reg number from name
      detectedRegNo = extractRegNo(name) || undefined;

      // Check local DB by name
      const product = await getProductByRegNo(detectedRegNo || name);
      if (product) {
        detectedRegNo = product.reg_no;
      }
    }

    logger.info('Verify request', { inputType, inputValue, detectedRegNo });

    try {
      // Verify via Greenbook
      const greenbook = await verifyViaGreenbook(normalizedQuery, detectedRegNo);

      const lookup: ProductLookup = {
        id: nanoid(),
        inputType,
        inputValue,
        normalizedQuery,
        greenbook,
        createdAt: new Date().toISOString(),
      };

      // Save to DB for analytics (optional)
      await saveVerificationLookup(lookup).catch(err => {
        logger.warn('Failed to save lookup', { error: err.message });
      });

      return lookup;
    } catch (error: any) {
      logger.error('Verify error', { error: error.message });
      return reply.code(500).send({ error: 'Verification failed. Please try again.' });
    }
  });
}
