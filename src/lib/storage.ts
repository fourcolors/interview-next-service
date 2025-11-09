/**
 * In-memory storage for interview prompts.
 *
 * This module provides a simple in-memory storage solution for managing interview
 * prompts. It includes a default prompt for product discovery interviews about a
 * barbershop scheduling application.
 *
 * Key exports:
 * - Prompt: Type definition for prompt objects
 * - CreatePromptRequest: Type definition for creating new prompts
 * - prompts: In-memory array of prompts (mutable)
 *
 * Storage characteristics:
 * - In-memory only - data is lost on server restart
 * - Mutable array - can be modified by API routes
 * - Thread-safe for single-process Node.js (no race conditions)
 * - Not suitable for production multi-instance deployments
 *
 * Usage:
 * - Read prompts: const allPrompts = prompts
 * - Find prompt: prompts.find(p => p.id === id)
 * - Add prompt: prompts.push(newPrompt)
 *
 * Future improvements:
 * - Replace with database (SQLite, PostgreSQL)
 * - Add persistent file storage
 * - Implement caching layer
 *
 * Dependencies:
 * - STORAGE_DEFAULTS from constants (for default prompt ID)
 */

import { STORAGE_DEFAULTS } from "./constants";

/**
 * Represents an interview prompt with metadata.
 *
 * Prompts define the AI agent's behavior, interview questions, and conversation
 * style for conducting user interviews.
 */
export type Prompt = {
  id: string;
  prompt: string;
  createdAt: Date;
};

/**
 * Request payload for creating a new prompt.
 *
 * Used by the POST /api/questionnaire-prompt-builder endpoint to validate
 * incoming prompt creation requests.
 */
export type CreatePromptRequest = {
  id: string;
  prompt: string;
};

/**
 * In-memory storage array for interview prompts.
 *
 * This array is initialized with a default product discovery interview prompt
 * and can be modified by API routes to add, update, or remove prompts.
 *
 * WARNING: All data is lost when the server restarts. This is suitable for
 * development but should be replaced with a database for production use.
 *
 * Default prompt structure:
 * - ID: 'default' (from STORAGE_DEFAULTS.DEFAULT_PROMPT_ID)
 * - Purpose: Product discovery interview for barbershop scheduling app
 * - Style: Conversational, empathetic, user-focused
 * - Duration: ~10 minutes
 *
 * @example
 * // Find the default prompt
 * const defaultPrompt = prompts.find(p => p.id === 'default')
 *
 * @example
 * // Add a new prompt
 * prompts.push({
 *   id: 'new-prompt-id',
 *   prompt: 'Interview prompt text...',
 *   createdAt: new Date()
 * })
 */
export const prompts: Prompt[] = [
  {
    id: STORAGE_DEFAULTS.DEFAULT_PROMPT_ID,
    prompt: `You are conducting a product discovery interview about a barbershop scheduling application.`,
    createdAt: new Date("2025-01-01T00:00:00.000Z"),
  },
];
