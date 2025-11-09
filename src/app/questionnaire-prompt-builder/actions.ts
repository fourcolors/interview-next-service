/**
 * Questionnaire Prompt Builder - Server Actions
 *
 * This module provides server-side functions for managing interview prompts.
 * These functions run exclusively on the server and can be called from both
 * server components and client components.
 *
 * Available Actions:
 * - getPrompt() - Fetches the current prompt from storage
 * - createPrompt() - Saves a new prompt and revalidates the page cache
 *
 * Architecture:
 * - Uses fetch to call internal API routes (/api/questionnaire-prompt-builder)
 * - Handles errors gracefully by returning null or throwing descriptive errors
 * - Integrates with Next.js cache revalidation for fresh data
 *
 * Data Flow:
 * 1. Server Component calls getPrompt() on initial load
 * 2. Client Component displays form with fetched prompt
 * 3. User edits and saves via createPrompt()
 * 4. revalidatePath() clears cache for the builder page
 * 5. Router refresh in client re-fetches via getPrompt()
 *
 * Dependencies:
 * - env.NEXT_PUBLIC_BASE_URL - Base URL for internal API calls
 * - API_ROUTES constants - Type-safe route paths
 * - Prompt type from storage module
 */

"use server";

import type { Prompt } from "@/lib/storage";
import { env } from "@/lib/env";
import { revalidatePath } from "next/cache";
import {
  API_ROUTES,
  APP_ROUTES,
  ERROR_MESSAGES,
  STORAGE_DEFAULTS,
} from "@/lib/constants";

/**
 * Get Prompt
 *
 * Fetches the current interview prompt from storage via the API route.
 * Can be called from server components during page rendering.
 *
 * @returns Promise resolving to prompt object or null if none exists or on error
 *
 * Error Handling:
 * - Returns null instead of throwing to allow graceful empty state
 * - Logs errors for debugging
 * - Uses cache: 'no-store' to ensure fresh data
 */
export async function getPrompt(): Promise<{ prompt: string } | null> {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_BASE_URL}${API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER}`,
      {
        method: "GET",
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(ERROR_MESSAGES.LOAD_PROMPT_ERROR, error);
    return null;
  }
}

/**
 * Create Prompt
 *
 * Saves a new interview prompt to storage via the API route.
 * Called from client component when user saves the form.
 *
 * @param promptText - The interview prompt text to save
 * @returns Promise resolving to the saved Prompt object
 * @throws Error if the save operation fails
 *
 * Behavior:
 * - Generates unique ID using timestamp prefix
 * - Posts prompt to API with cache: 'no-store'
 * - Revalidates the builder page to clear Next.js cache
 * - Throws descriptive error on failure
 *
 * Cache Strategy:
 * - revalidatePath() ensures next page visit fetches fresh data
 * - Combined with router.refresh() in client for immediate UI update
 */
export async function createPrompt(promptText: string): Promise<Prompt> {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_BASE_URL}${API_ROUTES.QUESTIONNAIRE_PROMPT_BUILDER}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: `${STORAGE_DEFAULTS.PROMPT_ID_PREFIX}${Date.now()}`,
          prompt: promptText,
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || ERROR_MESSAGES.CREATE_PROMPT_ERROR);
    }

    const data = await response.json();

    revalidatePath(APP_ROUTES.QUESTIONNAIRE_BUILDER);

    return data;
  } catch (error) {
    console.error(ERROR_MESSAGES.SAVE_PROMPT_ERROR, error);
    throw new Error(ERROR_MESSAGES.CREATE_PROMPT_ERROR);
  }
}
