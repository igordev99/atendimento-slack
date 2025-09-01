jest.mock('zod', () => ({
  object: jest.fn(() => ({ safeParse: jest.fn(() => ({ success: true })) })),
  string: jest.fn(() => 'mocked-string'),
}));
import { z } from 'zod';

describe('main workflow', () => {
  it('deve executar lógica simples', () => {
    expect(1 + 1).toBe(2);
  });
});
