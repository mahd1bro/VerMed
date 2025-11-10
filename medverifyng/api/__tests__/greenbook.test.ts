import { buildGreenbookLink } from '../src/services/greenbook';

describe('greenbook service', () => {
  test('buildGreenbookLink creates correct URL', () => {
    const link = buildGreenbookLink('Paracetamol');
    expect(link).toContain('greenbook.nafdac.gov.ng');
    expect(link).toContain('Paracetamol');
  });
});
