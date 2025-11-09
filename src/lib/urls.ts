import { API_ROUTES, API_QUERY_PARAMS, DEFAULT_VALUES } from './constants';

/**
 * Builds the token API URL with room and username query parameters
 */
export function buildTokenUrl(room: string, username: string): string {
  const params = new URLSearchParams({
    [API_QUERY_PARAMS.ROOM]: room,
    [API_QUERY_PARAMS.USERNAME]: username,
  });
  return `${API_ROUTES.TOKEN}?${params.toString()}`;
}

/**
 * Builds a full URL for testing purposes
 */
export function buildFullUrl(path: string, queryParams?: Record<string, string>): string {
  const url = `${DEFAULT_VALUES.BASE_URL}${path}`;
  if (queryParams) {
    const params = new URLSearchParams(queryParams);
    return `${url}?${params.toString()}`;
  }
  return url;
}
