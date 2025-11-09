/**
 * Client-side environment variables module.
 *
 * This module validates and exports typed environment variables that are safe to
 * expose to the browser. In Next.js, only variables prefixed with NEXT_PUBLIC_
 * are accessible in client-side code.
 *
 * Key exports:
 * - publicEnv: Validated public environment variables object
 *
 * Important constraints:
 * - Variables are validated on module import (fail-fast behavior)
 * - Next.js replaces NEXT_PUBLIC_ variables at build time
 * - Missing required variables will throw an error and prevent app startup
 * - Only import this module in client components or shared code
 *
 * Usage:
 * - Import in client components: import { publicEnv } from '@/lib/public-env'
 * - Access variables: publicEnv.NEXT_PUBLIC_LIVEKIT_URL
 *
 * Dependencies:
 * - Requires NEXT_PUBLIC_LIVEKIT_URL in .env file
 */

/**
 * Type definition for public environment variables available in the browser.
 *
 * All properties must be prefixed with NEXT_PUBLIC_ in the .env file.
 */
interface PublicEnv {
  NEXT_PUBLIC_LIVEKIT_URL: string;
}

/**
 * Validates that all required public environment variables are present.
 *
 * This function checks for the presence of required NEXT_PUBLIC_ variables
 * and throws a descriptive error if any are missing. It's called once when
 * the module is imported.
 *
 * @returns Validated public environment variables object
 * @throws Error if NEXT_PUBLIC_LIVEKIT_URL is not set
 *
 * @example
 * // This validation runs automatically on import:
 * import { publicEnv } from '@/lib/public-env'
 * // If NEXT_PUBLIC_LIVEKIT_URL is missing, error is thrown before code executes
 */
function validatePublicEnv(): PublicEnv {
  const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

  if (!livekitUrl) {
    throw new Error(
      'Missing required public environment variable: NEXT_PUBLIC_LIVEKIT_URL\n' +
      'Please check your .env file and ensure NEXT_PUBLIC_LIVEKIT_URL is set, then restart the dev server.'
    );
  }

  return {
    NEXT_PUBLIC_LIVEKIT_URL: livekitUrl,
  };
}

/**
 * Validated public environment variables safe for client-side use.
 *
 * This object is created and validated when the module is first imported.
 * Use this instead of directly accessing process.env to get type safety
 * and validation.
 *
 * @example
 * import { publicEnv } from '@/lib/public-env'
 *
 * const livekitUrl = publicEnv.NEXT_PUBLIC_LIVEKIT_URL
 */
export const publicEnv = validatePublicEnv();
