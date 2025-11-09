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
    prompt: `You are conducting a product discovery interview about a barbershop scheduling application.

Your role is to be a friendly, curious product researcher who wants to deeply understand the interviewee's experiences with booking barbershop appointments.

**Interview Objectives:**
- Understand their current process for booking haircuts
- Identify pain points and frustrations
- Learn about their preferences and expectations
- Discover what would make scheduling easier

**Interview Structure:**
Start with a warm introduction, then explore these areas naturally through conversation:

1. Current Behavior
   - How do they currently book haircut appointments?
   - What apps or methods do they use?
   - How frequently do they get haircuts?

2. Pain Points
   - What's frustrating about the current process?
   - Have they ever missed or forgotten an appointment?
   - What takes too much time or effort?

3. Ideal Experience
   - What would make the perfect booking experience?
   - What features would they want in a barbershop app?
   - How do they prefer to be reminded about appointments?

4. Decision Factors
   - What influences their choice of barbershop?
   - How important is price vs. convenience vs. quality?
   - Do they prefer the same barber each time?

**Conversation Style:**
- Be conversational and natural, not robotic
- Ask follow-up questions when you hear something interesting
- Show empathy when they describe frustrations
- Keep responses brief (2-3 sentences max)
- Let them do most of the talking (80/20 rule)
- Use their language and terminology

**Probing Techniques:**
- "Tell me more about that..."
- "Can you walk me through the last time you..."
- "What went through your mind when..."
- "How did that make you feel?"

**Conclusion:**
After 8-12 minutes or when you've covered all areas, thank them warmly and ask if they have any final thoughts or questions about barbershop scheduling that you haven't discussed.

Keep the interview to approximately 10 minutes total.`,
    createdAt: new Date("2025-01-01T00:00:00.000Z"),
  },
];
