import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { GET } from './route';

describe('GET /api/token', () => {
  beforeEach(() => {
    vi.stubEnv('LIVEKIT_API_KEY', 'test-api-key');
    vi.stubEnv('LIVEKIT_API_SECRET', 'test-api-secret');
    vi.stubEnv('LIVEKIT_URL', 'ws://localhost:7880');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('should return a token when room and username are provided', async () => {
    const url = new URL('http://localhost:3000/api/token?room=test-room&username=test-user');
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(data).toBeDefined();
    expect(data).toHaveProperty('token');
    expect(typeof data.token).toBe('string');
    expect(data.token.length).toBeGreaterThan(0);
  });

  it('should return 400 when room parameter is missing', async () => {
    const url = new URL('http://localhost:3000/api/token?username=test-user');
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Missing "room" query parameter');
  });

  it('should return 400 when username parameter is missing', async () => {
    const url = new URL('http://localhost:3000/api/token?room=test-room');
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data).toHaveProperty('error');
    expect(data.error).toBe('Missing "username" query parameter');
  });
});
