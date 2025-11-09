/**
 * Server-side environment variables
 *
 * This module validates and exports typed environment variables for backend use.
 * Validation occurs on module import, ensuring the application fails fast if
 * required variables are missing.
 */

interface ServerEnv {
  LIVEKIT_URL: string;
  LIVEKIT_API_KEY: string;
  LIVEKIT_API_SECRET: string;
  OPENAI_API_KEY?: string;
  NEXT_PUBLIC_BASE_URL: string;
}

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

// Validate and export environment variables
export const env = validateServerEnv();
