/**
 * Client-side environment variables
 *
 * This module validates and exports typed environment variables for frontend use.
 * Only variables prefixed with NEXT_PUBLIC_ are accessible in the browser.
 * Validation occurs on module import, ensuring the application fails fast if
 * required variables are missing.
 */

interface PublicEnv {
  NEXT_PUBLIC_LIVEKIT_URL: string;
}

function validatePublicEnv(): PublicEnv {
  // Next.js replaces process.env.NEXT_PUBLIC_* with the actual values at build time
  // So we directly access them here - they'll be undefined if not set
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

// Validate and export public environment variables
export const publicEnv = validatePublicEnv();
