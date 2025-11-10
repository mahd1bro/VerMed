/**
 * Query normalization and NAFDAC reg number detection
 */

/**
 * Normalize product name or registration number
 * - Trim whitespace
 * - Convert to lowercase
 * - Collapse multiple spaces
 * - Remove special chars except alphanumeric, spaces, hyphens
 */
export function normalizeQuery(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9\s\-]/gi, '');
}

/**
 * Detect and extract NAFDAC registration number from text
 * Common patterns: A4-1234, A4 1234, B5-2345, etc.
 */
export function extractRegNo(text: string): string | null {
  const match = text.match(/[A-Z]\d[\-\s]?\d{4,5}/i);
  return match ? match[0].toUpperCase().replace(/\s/g, '-') : null;
}

/**
 * Check if input looks like a barcode (all numeric, 8-14 digits)
 */
export function isBarcode(input: string): boolean {
  return /^\d{8,14}$/.test(input);
}
