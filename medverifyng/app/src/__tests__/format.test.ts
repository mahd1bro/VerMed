import { normalizeQuery, extractRegNo, truncate } from '../utils/format';

describe('format utils', () => {
  test('normalizeQuery removes special chars and lowercases', () => {
    expect(normalizeQuery('  Paracetamol 500mg  ')).toBe('paracetamol 500mg');
    expect(normalizeQuery('Product@Name#123')).toBe('productname123');
  });

  test('extractRegNo finds NAFDAC reg numbers', () => {
    expect(extractRegNo('Product A4-1234')).toBe('A4-1234');
    expect(extractRegNo('No reg here')).toBeNull();
  });

  test('truncate limits string length', () => {
    expect(truncate('Short', 10)).toBe('Short');
    expect(truncate('This is a long string', 10)).toBe('This is...');
  });
});
