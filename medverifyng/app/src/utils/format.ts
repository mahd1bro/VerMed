/**
 * Formatting and normalization utilities
 */

/**
 * Normalize product name or registration number for consistent querying
 * - Collapses whitespace
 * - Converts to lowercase
 * - Removes special chars except alphanumeric, spaces, hyphens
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
 * Pattern: A4-XXXX or similar
 */
export function extractRegNo(text: string): string | null {
  const match = text.match(/[A-Z]\d[\-\s]?\d{4,5}/i);
  return match ? match[0].toUpperCase().replace(/\s/g, '') : null;
}

/**
 * Format date to readable string
 */
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Truncate long strings with ellipsis
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - 3) + '...';
}
