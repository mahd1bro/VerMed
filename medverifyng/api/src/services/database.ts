/**
 * PostgreSQL database connection and queries
 */

import { Pool, QueryResult } from 'pg';
import { ENV } from '../config/env';
import { logger } from './logger';

const pool = new Pool({
  connectionString: ENV.DATABASE_URL,
});

pool.on('error', (err) => {
  logger.error('Unexpected database error', { error: err.message });
});

/**
 * Execute a query with parameters
 */
export async function query(text: string, params?: any[]): Promise<QueryResult> {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.debug('Query executed', { text, duration, rows: result.rowCount });
    return result;
  } catch (error: any) {
    logger.error('Query error', { text, error: error.message });
    throw error;
  }
}

/**
 * Search products by normalized query
 */
export async function searchProducts(normalizedQuery: string): Promise<any[]> {
  const result = await query(
    `SELECT id, name, reg_no, manufacturer 
     FROM products 
     WHERE LOWER(name) LIKE $1 OR LOWER(reg_no) LIKE $1 
     LIMIT 10`,
    [`%${normalizedQuery}%`]
  );
  return result.rows;
}

/**
 * Get product by registration number
 */
export async function getProductByRegNo(regNo: string): Promise<any | null> {
  const result = await query(
    `SELECT * FROM products WHERE UPPER(reg_no) = $1 LIMIT 1`,
    [regNo.toUpperCase()]
  );
  return result.rows[0] || null;
}

/**
 * Get product by barcode
 */
export async function getProductByBarcode(barcode: string): Promise<any | null> {
  const result = await query(
    `SELECT * FROM products WHERE barcode = $1 LIMIT 1`,
    [barcode]
  );
  return result.rows[0] || null;
}

/**
 * Save a verification lookup
 */
export async function saveVerificationLookup(lookup: any): Promise<void> {
  await query(
    `INSERT INTO verification_lookups 
     (id, input_type, input_value, normalized_query, status, created_at) 
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      lookup.id,
      lookup.inputType,
      lookup.inputValue,
      lookup.normalizedQuery,
      lookup.greenbook.status,
      lookup.createdAt,
    ]
  );
}

/**
 * Health check
 */
export async function healthCheck(): Promise<boolean> {
  try {
    await query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}
