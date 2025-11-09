import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { GET } from './route';
import {
  API_ROUTES,
  API_QUERY_PARAMS,
  HTTP_STATUS,
  ERROR_MESSAGES
} from '@/lib/constants';
import { buildFullUrl } from '@/lib/urls';

describe(`GET ${API_ROUTES.TOKEN}`, () => {
  beforeEach(() => {
    vi.stubEnv('LIVEKIT_API_KEY', 'test-api-key');
    vi.stubEnv('LIVEKIT_API_SECRET', 'test-api-secret');
    vi.stubEnv('LIVEKIT_URL', 'ws://localhost:7880');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('should return a token when room and username are provided', async () => {
    const url = new URL(buildFullUrl(API_ROUTES.TOKEN, {
      [API_QUERY_PARAMS.ROOM]: 'test-room',
      [API_QUERY_PARAMS.USERNAME]: 'test-user'
    }));
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(data).toBeDefined();
    expect(data).toHaveProperty('token');
    expect(typeof data.token).toBe('string');
    expect(data.token.length).toBeGreaterThan(0);
  });

  it('should return 400 when room parameter is missing', async () => {
    const url = new URL(buildFullUrl(API_ROUTES.TOKEN, {
      [API_QUERY_PARAMS.USERNAME]: 'test-user'
    }));
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(data).toHaveProperty('error');
    expect(data.error).toBe(ERROR_MESSAGES.MISSING_ROOM);
  });

  it('should return 400 when username parameter is missing', async () => {
    const url = new URL(buildFullUrl(API_ROUTES.TOKEN, {
      [API_QUERY_PARAMS.ROOM]: 'test-room'
    }));
    const request = new NextRequest(url);

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(data).toHaveProperty('error');
    expect(data.error).toBe(ERROR_MESSAGES.MISSING_USERNAME);
  });
});
