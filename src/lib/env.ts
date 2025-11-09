/**
 * Server-side environment variables module.
 *
 * This module validates and exports typed environment variables for backend use.
 * These variables should only be accessed in server-side code (API routes,
 * Server Components, server actions).
 *
 * Key exports:
 * - env: Validated server environment variables object
 *
 * Important constraints:
 * - Variables are validated on module import (fail-fast behavior)
 * - Missing required variables will throw an error and prevent app startup
 * - NEVER import this module in client components (will expose secrets)
 * - Only use in API routes, Server Components, and server-side utilities
 *
 * Required environment variables:
 * - LIVEKIT_URL: WebSocket URL for LiveKit server
 * - LIVEKIT_API_KEY: API key for LiveKit authentication
 * - LIVEKIT_API_SECRET: API secret for signing LiveKit tokens
 *
 * Optional environment variables:
 * - OPENAI_API_KEY: OpenAI API key for AI agent integration
 * - NEXT_PUBLIC_BASE_URL: Base URL for the application (defaults to localhost:3000)
 *
 * Usage:
 * - Import in API routes: import { env } from '@/lib/env'
 * - Access variables: env.LIVEKIT_API_KEY
 *
 * Dependencies:
 * - See env.example for required .env file configuration
 */

/**
 * Type definition for server-side environment variables.
 *
 * All required properties must be present in the .env file.
 * Optional properties may be undefined.
 */
interface ServerEnv {
  LIVEKIT_URL: string;
  LIVEKIT_API_KEY: string;
  LIVEKIT_API_SECRET: string;
  OPENAI_API_KEY?: string;
  NEXT_PUBLIC_BASE_URL: string;
}

/**
 * Validates that all required server environment variables are present.
 *
 * This function checks for the presence of required environment variables
 * and throws a descriptive error if any are missing. It's called once when
 * the module is imported.
 *
 * @returns Validated server environment variables object
 * @throws Error if any required variables are missing
 *
 * @example
 * // This validation runs automatically on import:
 * import { env } from '@/lib/env'
 * // If required variables are missing, error is thrown before code executes
 */
function validateServerEnv(): ServerEnv {
  const requiredVars = [
    'LIVEKIT_URL',
    'LIVEKIT_API_KEY',
    'LIVEKIT_API_SECRET',
  ] as const;

  const missing: string[] = [];

  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      missing.push(varName);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please check your .env file and ensure all required variables are set.'
    );
  }

  return {
    LIVEKIT_URL: process.env.LIVEKIT_URL!,
    LIVEKIT_API_KEY: process.env.LIVEKIT_API_KEY!,
    LIVEKIT_API_SECRET: process.env.LIVEKIT_API_SECRET!,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  };
}

/**
 * Validated server environment variables.
 *
 * This object is created and validated when the module is first imported.
 * Use this instead of directly accessing process.env to get type safety
 * and validation.
 *
 * WARNING: Only use in server-side code. Importing in client components
 * will expose secrets to the browser.
 *
 * @example
 * // In an API route
 * import { env } from '@/lib/env'
 *
 * const token = new AccessToken(env.LIVEKIT_API_KEY, env.LIVEKIT_API_SECRET)
 */
export const env = validateServerEnv();
