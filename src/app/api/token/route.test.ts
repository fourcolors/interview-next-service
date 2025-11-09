/**
 * Test Suite: LiveKit Token API Route
 *
 * This test suite validates the token generation endpoint that provides
 * LiveKit access tokens for clients joining interview rooms.
 *
 * Test coverage:
 * - Successful token generation with valid parameters
 * - Parameter validation (room and username requirements)
 * - Error responses for missing or invalid input
 *
 * Test setup:
 * - Mocks LiveKit environment variables (API key, secret, URL)
 * - Uses Vitest environment stubbing for isolated tests
 * - Cleans up environment stubs after each test
 *
 * @module api/token/tests
 */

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
  /**
   * Set up test environment before each test.
   * Stubs LiveKit environment variables with test values.
   */
  beforeEach(() => {
    vi.stubEnv('LIVEKIT_API_KEY', 'test-api-key');
    vi.stubEnv('LIVEKIT_API_SECRET', 'test-api-secret');
    vi.stubEnv('LIVEKIT_URL', 'ws://localhost:7880');
  });

  /**
   * Clean up test environment after each test.
   * Removes all environment variable stubs.
   */
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  /**
   * Verifies successful token generation when all required parameters are provided.
   * Expects a valid JWT token string in the response.
   */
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

  /**
   * Verifies proper error handling when the room parameter is missing.
   * Expects a 400 Bad Request response with an appropriate error message.
   */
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

  /**
   * Verifies proper error handling when the username parameter is missing.
   * Expects a 400 Bad Request response with an appropriate error message.
   */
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
