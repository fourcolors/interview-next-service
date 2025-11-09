import { describe, it, expect } from 'vitest';
import { GET } from './route';

describe('GET /api/questionnaire-prompt-builder', () => {
  it('should return a prompt object', async () => {
    const response = await GET();
    const data = await response.json();

    expect(data).toBeDefined();
    expect(data).toHaveProperty('prompt');
    expect(typeof data.prompt).toBe('string');
    expect(data.prompt.length).toBeGreaterThan(0);
  });
});
