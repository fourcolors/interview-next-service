"use server";

import type { Prompt } from "@/lib/storage";
import { env } from "@/lib/env";
import { revalidatePath } from "next/cache";

/**
 * Loads the current prompt - can be called from Server Components
 */
export async function getPrompt(): Promise<{ prompt: string } | null> {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_BASE_URL}/api/questionnaire-prompt-builder`,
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
    console.error("Error loading prompt:", error);
    return null;
  }
}

/**
 * Creates a new prompt and revalidates the page
 */
export async function createPrompt(promptText: string): Promise<Prompt> {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_BASE_URL}/api/questionnaire-prompt-builder`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: `prompt-${Date.now()}`,
          prompt: promptText,
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create prompt");
    }

    const data = await response.json();

    // Revalidate the page to reflect the new data
    revalidatePath("/questionnaire-prompt-builder");

    return data;
  } catch (error) {
    console.error("Error creating prompt:", error);
    throw new Error("Failed to create prompt");
  }
}
