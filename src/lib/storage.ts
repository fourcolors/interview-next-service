/**
 * In-memory storage for interview prompts.
 * WARNING: Data is lost on server restart - not suitable for production.
 */

import { STORAGE_DEFAULTS } from "./constants";

export type Prompt = {
  id: string;
  prompt: string;
  createdAt: Date;
};

export type CreatePromptRequest = {
  id: string;
  prompt: string;
};
export const prompts: Prompt[] = [
  {
    id: STORAGE_DEFAULTS.DEFAULT_PROMPT_ID,
    prompt: `You are conducting a product discovery interview about a barbershop scheduling application.`,
    createdAt: new Date("2025-01-01T00:00:00.000Z"),
  },
];
