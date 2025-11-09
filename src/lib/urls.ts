/**
 * URL construction utilities for API routes.
 *
 * This module provides type-safe URL builders for constructing API endpoint URLs
 * with query parameters. It ensures consistent URL formatting and reduces the risk
 * of typos in query parameter names.
 *
 * Key exports:
 * - buildTokenUrl: Constructs LiveKit token API URL with room and username
 * - buildFullUrl: Constructs full URLs for testing (includes base URL)
 *
 * Usage patterns:
 * - Use buildTokenUrl in client code to fetch LiveKit access tokens
 * - Use buildFullUrl in tests to create complete URLs with localhost base
 *
 * Dependencies:
 * - API_ROUTES, API_QUERY_PARAMS, DEFAULT_VALUES from constants
 */

import { API_ROUTES, API_QUERY_PARAMS, DEFAULT_VALUES } from './constants';

/**
 * Builds the LiveKit token API URL with required query parameters.
 *
 * This function constructs a properly formatted URL for fetching LiveKit access
 * tokens. It ensures the room and username parameters are correctly encoded.
 *
 * @param room - The LiveKit room name to join
 * @param username - The participant's display name
 * @returns A complete URL path with query parameters (e.g., '/api/token?room=interview&username=user123')
 *
 * @example
 * // In a client component fetching a token
 * const tokenUrl = buildTokenUrl('interview-room', 'John Doe')
 * const response = await fetch(tokenUrl)
 * // Fetches: /api/token?room=interview-room&username=John+Doe
 *
 * @example
 * // With the default room and username
 * import { LIVEKIT_DEFAULTS } from '@/lib/constants'
 * const tokenUrl = buildTokenUrl(
 *   LIVEKIT_DEFAULTS.ROOM_NAME,
 *   LIVEKIT_DEFAULTS.USER_NAME
 * )
 */
export function buildTokenUrl(room: string, username: string): string {
  const params = new URLSearchParams({
    [API_QUERY_PARAMS.ROOM]: room,
    [API_QUERY_PARAMS.USERNAME]: username,
  });
  return `${API_ROUTES.TOKEN}?${params.toString()}`;
}

/**
 * Builds a full URL including the base domain for testing purposes.
 *
 * This function constructs complete URLs with the base domain (localhost:3000 by default)
 * and is primarily used in test files where absolute URLs are required.
 *
 * @param path - The URL path (e.g., '/api/token')
 * @param queryParams - Optional query parameters as key-value pairs
 * @returns A complete URL including protocol and domain
 *
 * @example
 * // Simple path without query params
 * buildFullUrl('/api/questionnaire-prompt-builder')
 * // Returns: 'http://localhost:3000/api/questionnaire-prompt-builder'
 *
 * @example
 * // Path with query parameters
 * buildFullUrl('/api/token', { room: 'test-room', username: 'tester' })
 * // Returns: 'http://localhost:3000/api/token?room=test-room&username=tester'
 */
export function buildFullUrl(path: string, queryParams?: Record<string, string>): string {
  const url = `${DEFAULT_VALUES.BASE_URL}${path}`;
  if (queryParams) {
    const params = new URLSearchParams(queryParams);
    return `${url}?${params.toString()}`;
  }
  return url;
}
