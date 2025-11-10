import { normalizeQuery, extractRegNo, isBarcode } from '../src/services/normalize';

describe('normalize service', () => {
  test('normalizeQuery cleans input', () => {
    expect(normalizeQuery('  Product  Name  ')).toBe('product name');
    expect(normalizeQuery('Product@123#')).toBe('product123');
  });

  test('extractRegNo finds NAFDAC numbers', () => {
    expect(extractRegNo('Product A4-1234')).toBe('A4-1234');
    expect(extractRegNo('Product A4 1234')).toBe('A4-1234');
    expect(extractRegNo('No reg')).toBeNull();
  });

  test('isBarcode detects barcodes', () => {
    expect(isBarcode('1234567890')).toBe(true);
    expect(isBarcode('12345678901234')).toBe(true);
    expect(isBarcode('12345')).toBe(false);
    expect(isBarcode('abc123')).toBe(false);
  });
});
