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
 * Loads the current prompt - can be called from Server Components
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
      // Return null if no prompts available instead of throwing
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
 * Creates a new prompt and revalidates the page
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

    // Revalidate the page to reflect the new data
    revalidatePath(APP_ROUTES.QUESTIONNAIRE_BUILDER);

    return data;
  } catch (error) {
    console.error(ERROR_MESSAGES.SAVE_PROMPT_ERROR, error);
    throw new Error(ERROR_MESSAGES.CREATE_PROMPT_ERROR);
  }
}
