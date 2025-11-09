/**
 * Application-wide constants and configuration values.
 *
 * This module centralizes all constant values used throughout the application,
 * organized into logical sections for easy navigation and maintenance.
 *
 * Key sections:
 * - API_ROUTES: API endpoint paths
 * - API_QUERY_PARAMS: Query parameter names for APIs
 * - APP_ROUTES: Frontend page routes
 * - HTTP_STATUS: Standard HTTP status codes
 * - LIVEKIT_DEFAULTS: Default values for LiveKit integration
 * - LIVEKIT_TOKEN_GRANTS: Permission configuration for LiveKit tokens
 * - ERROR_MESSAGES: Standardized error messages
 * - TIMEOUTS: Time duration constants
 * - STORAGE_DEFAULTS: Storage configuration and defaults
 * - DEFAULT_VALUES: Application-level defaults
 * - NEXT_CONFIG: Next.js configuration constants
 *
 * Usage patterns:
 * - Import specific constants: import { API_ROUTES } from '@/lib/constants'
 * - Use in type-safe way: API_ROUTES.TOKEN
 * - All objects are frozen with 'as const' for type safety
 *
 * Conventions:
 * - SCREAMING_SNAKE_CASE for constant object names
 * - Nested objects use PascalCase or camelCase for keys
 * - String values use single quotes
 * - Related constants grouped in objects
 */

// =============================================================================
// API ROUTES & ENDPOINTS
// =============================================================================

/**
 * API endpoint paths for server-side routes.
 *
 * Use these constants instead of hardcoded strings to ensure consistency
 * and catch typos at compile time.
 *
 * @example
 * fetch(API_ROUTES.TOKEN)
 */
export const API_ROUTES = {
  TOKEN: '/api/token',
  QUESTIONNAIRE_PROMPT_BUILDER: '/api/questionnaire-prompt-builder',
} as const;

/**
 * Query parameter names used in API requests.
 *
 * Ensures consistent parameter naming across the application.
 *
 * @example
 * const params = new URLSearchParams({
 *   [API_QUERY_PARAMS.ROOM]: 'interview-room',
 *   [API_QUERY_PARAMS.USERNAME]: 'user123'
 * })
 */
export const API_QUERY_PARAMS = {
  ROOM: 'room',
  USERNAME: 'username',
} as const;

// =============================================================================
// APP ROUTES
// =============================================================================

/**
 * Frontend page routes for client-side navigation.
 *
 * Use these constants for consistent routing throughout the application.
 *
 * @example
 * import { APP_ROUTES } from '@/lib/constants'
 * router.push(APP_ROUTES.CALL)
 */
export const APP_ROUTES = {
  HOME: '/',
  QUESTIONNAIRE_BUILDER: '/questionnaire-prompt-builder',
  CALL: '/call',
} as const;

// =============================================================================
// HTTP STATUS CODES
// =============================================================================

/**
 * Standard HTTP status codes used in API responses.
 *
 * Use these instead of magic numbers for better code readability
 * and to catch typos at compile time.
 *
 * @example
 * return NextResponse.json({ error: 'Not found' }, { status: HTTP_STATUS.NOT_FOUND })
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// =============================================================================
// LIVEKIT CONFIGURATION
// =============================================================================

/**
 * Default values for LiveKit room and user configuration.
 *
 * These defaults are used when creating LiveKit rooms and tokens for
 * interview sessions.
 *
 * @example
 * const room = LIVEKIT_DEFAULTS.ROOM_NAME
 * const username = LIVEKIT_DEFAULTS.USER_NAME
 */
export const LIVEKIT_DEFAULTS = {
  ROOM_NAME: 'quickstart-room',
  USER_NAME: 'quickstart-user',
} as const;

/**
 * Permission grants for LiveKit access tokens.
 *
 * These grants determine what participants can do in a LiveKit room.
 * All grants are enabled by default to allow full interactivity.
 *
 * - roomJoin: Allows participant to join the room
 * - canPublish: Allows participant to publish audio/video tracks
 * - canSubscribe: Allows participant to receive audio/video from others
 *
 * @example
 * import { AccessToken } from 'livekit-server-sdk'
 * const token = new AccessToken(apiKey, apiSecret, {
 *   identity: username,
 * })
 * token.addGrant(LIVEKIT_TOKEN_GRANTS)
 */
export const LIVEKIT_TOKEN_GRANTS = {
  roomJoin: true,
  canPublish: true,
  canSubscribe: true,
} as const;

// =============================================================================
// ERROR MESSAGES
// =============================================================================

/**
 * Standardized error messages used throughout the application.
 *
 * Centralizing error messages ensures consistent user-facing errors and
 * makes it easier to update messaging or add internationalization later.
 *
 * Categories:
 * - Token API: Errors from /api/token endpoint
 * - Questionnaire API: Errors from /api/questionnaire-prompt-builder
 * - Actions: Errors from server actions and client operations
 *
 * @example
 * if (!room) {
 *   return NextResponse.json(
 *     { error: ERROR_MESSAGES.MISSING_ROOM },
 *     { status: HTTP_STATUS.BAD_REQUEST }
 *   )
 * }
 */
export const ERROR_MESSAGES = {
  // Token API
  MISSING_ROOM: 'Missing "room" query parameter',
  MISSING_USERNAME: 'Missing "username" query parameter',
  SERVER_MISCONFIGURED: 'Server misconfigured',

  // Questionnaire API
  NO_PROMPTS: 'No prompts available',
  INVALID_ID: 'Invalid or missing id',
  INVALID_PROMPT: 'Invalid or missing prompt',
  PARSE_ERROR: 'Failed to parse request body',

  // Actions
  CREATE_PROMPT_ERROR: 'Failed to create prompt',
  LOAD_PROMPT_ERROR: 'Error loading prompt:',
  SAVE_PROMPT_ERROR: 'Error saving prompt:',
} as const;

// =============================================================================
// TIMEOUTS & DURATIONS
// =============================================================================

/**
 * Time duration constants in milliseconds.
 *
 * Centralizing timeout values makes it easier to tune UX timing across
 * the application and ensures consistency.
 *
 * @example
 * setTimeout(() => setSaveStatus(null), TIMEOUTS.SAVE_STATUS_RESET)
 */
export const TIMEOUTS = {
  SAVE_STATUS_RESET: 3000,
} as const;

// =============================================================================
// STORAGE & DEFAULTS
// =============================================================================

/**
 * Configuration for prompt storage system.
 *
 * These values define the structure and naming conventions for stored
 * interview prompts.
 *
 * @example
 * const newPrompt = {
 *   id: STORAGE_DEFAULTS.PROMPT_ID_PREFIX + Date.now(),
 *   prompt: 'Interview prompt text...',
 *   createdAt: new Date()
 * }
 */
export const STORAGE_DEFAULTS = {
  PROMPT_ID_PREFIX: 'prompt-',
  DEFAULT_PROMPT_ID: 'default',
} as const;

/**
 * Application-level default values.
 *
 * These values are used as fallbacks when environment variables or
 * configuration values are not provided.
 *
 * @example
 * const baseUrl = env.NEXT_PUBLIC_BASE_URL || DEFAULT_VALUES.BASE_URL
 */
export const DEFAULT_VALUES = {
  BASE_URL: 'http://localhost:3000',
} as const;

// =============================================================================
// CACHE & REVALIDATION
// =============================================================================

/**
 * Next.js-specific configuration constants.
 *
 * These values are used to configure Next.js features like caching,
 * revalidation, and rendering behavior.
 *
 * - REVALIDATE_NEVER: Disables automatic revalidation (set to 0)
 * - DYNAMIC_FORCE: Forces dynamic rendering for a route segment
 *
 * @example
 * // In a route handler to disable caching
 * export const revalidate = NEXT_CONFIG.REVALIDATE_NEVER
 *
 * @example
 * // In a page or layout to force dynamic rendering
 * export const dynamic = NEXT_CONFIG.DYNAMIC_FORCE
 */
export const NEXT_CONFIG = {
  REVALIDATE_NEVER: 0,
  DYNAMIC_FORCE: 'force-dynamic',
} as const;

