// =============================================================================
// API ROUTES & ENDPOINTS
// =============================================================================

export const API_ROUTES = {
  TOKEN: '/api/token',
  QUESTIONNAIRE_PROMPT_BUILDER: '/api/questionnaire-prompt-builder',
} as const;

export const API_QUERY_PARAMS = {
  ROOM: 'room',
  USERNAME: 'username',
} as const;

// =============================================================================
// APP ROUTES
// =============================================================================

export const APP_ROUTES = {
  QUESTIONNAIRE_BUILDER: '/questionnaire-prompt-builder',
  CALL: '/call',
} as const;

// =============================================================================
// HTTP STATUS CODES
// =============================================================================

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

export const LIVEKIT_DEFAULTS = {
  ROOM_NAME: 'quickstart-room',
  USER_NAME: 'quickstart-user',
} as const;

export const LIVEKIT_TOKEN_GRANTS = {
  roomJoin: true,
  canPublish: true,
  canSubscribe: true,
} as const;

// =============================================================================
// ERROR MESSAGES
// =============================================================================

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

export const TIMEOUTS = {
  SAVE_STATUS_RESET: 3000,
} as const;

// =============================================================================
// STORAGE & DEFAULTS
// =============================================================================

export const STORAGE_DEFAULTS = {
  PROMPT_ID_PREFIX: 'prompt-',
  DEFAULT_PROMPT_ID: 'default',
} as const;

export const DEFAULT_VALUES = {
  BASE_URL: 'http://localhost:3000',
} as const;

// =============================================================================
// CACHE & REVALIDATION
// =============================================================================

export const NEXT_CONFIG = {
  REVALIDATE_NEVER: 0,
  DYNAMIC_FORCE: 'force-dynamic',
} as const;

