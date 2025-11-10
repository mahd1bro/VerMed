import axios from 'axios';
import { searchProducts } from '../services/api';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API client', () => {
  beforeEach(() => {
    mockedAxios.create.mockReturnThis();
  });

  test('searchProducts returns candidates on success', async () => {
    mockedAxios.get.mockResolvedValue({
      data: { candidates: [{ id: '1', name: 'Test Product' }] },
    });

    const results = await searchProducts('test');
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe('Test Product');
  });
});
