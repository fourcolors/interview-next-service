/**
 * Questionnaire Prompt Builder API Route
 *
 * This endpoint manages interview prompts that are used by the AI agent during interviews.
 * The AI agent calls GET to retrieve the active prompt before conducting an interview,
 * while the questionnaire-prompt-builder UI uses POST to save new prompts.
 *
 * Key responsibilities:
 * - GET: Retrieves the most recently created prompt for the AI agent
 * - POST: Stores new prompts created by interviewers
 *
 * Storage:
 * - Uses in-memory array storage (defined in @/lib/storage)
 * - Prompts are stored with id, prompt text, and creation timestamp
 * - Data persists only during server runtime (resets on restart)
 *
 * Integration points:
 * - AI interview agent fetches prompts via GET endpoint
 * - Questionnaire prompt builder UI saves prompts via POST endpoint
 *
 * Validation:
 * - POST requests must include valid id (non-empty string)
 * - POST requests must include valid prompt text (non-empty string)
 * - Malformed JSON in POST body results in 400 error
 *
 * @module api/questionnaire-prompt-builder
 */

import { NextResponse } from "next/server";
import type { CreatePromptRequest, Prompt } from "@/lib/storage";
import { prompts } from "@/lib/storage";
import { HTTP_STATUS, ERROR_MESSAGES } from "@/lib/constants";

/**
 * Retrieves the most recently created interview prompt.
 *
 * This endpoint is designed to be called by the AI agent before starting an interview
 * to fetch the current prompt instructions. It returns only the prompt text, not the
 * full prompt object.
 *
 * Response format:
 * Success (200): { prompt: string }
 * Error (404): { error: string } - No prompts exist in storage
 *
 * @returns JSON response with the latest prompt text or error message
 */
export async function GET() {
  const lastPrompt = prompts[prompts.length - 1];

  if (!lastPrompt) {
    return NextResponse.json(
      { error: ERROR_MESSAGES.NO_PROMPTS },
      { status: HTTP_STATUS.NOT_FOUND },
    );
  }

  return NextResponse.json({
    prompt: lastPrompt.prompt,
  });
}

/**
 * Creates and stores a new interview prompt.
 *
 * This endpoint is called by the questionnaire-prompt-builder UI when an interviewer
 * saves a new prompt. The prompt is appended to the in-memory storage array.
 *
 * Request body format:
 * {
 *   id: string - Unique identifier for the prompt
 *   prompt: string - The interview prompt text
 * }
 *
 * Response format:
 * Success (201): { id: string, prompt: string, createdAt: Date }
 * Error (400): { error: string } - Invalid/missing id or prompt, or malformed JSON
 *
 * Side effects:
 * - Appends new prompt to the in-memory prompts array
 * - Sets createdAt timestamp to current server time
 *
 * @param request - Next.js request object containing the prompt data in JSON body
 * @returns JSON response with created prompt object or error message
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreatePromptRequest;

    if (!body.id || typeof body.id !== "string") {
      return NextResponse.json(
        { error: ERROR_MESSAGES.INVALID_ID },
        { status: HTTP_STATUS.BAD_REQUEST },
      );
    }

    if (!body.prompt || typeof body.prompt !== "string") {
      return NextResponse.json(
        { error: ERROR_MESSAGES.INVALID_PROMPT },
        { status: HTTP_STATUS.BAD_REQUEST },
      );
    }

    const newPrompt: Prompt = {
      id: body.id,
      prompt: body.prompt,
      createdAt: new Date(),
    };

    prompts.push(newPrompt);

    return NextResponse.json(newPrompt, { status: HTTP_STATUS.CREATED });
  } catch (error) {
    return NextResponse.json(
      { error: ERROR_MESSAGES.PARSE_ERROR },
      { status: HTTP_STATUS.BAD_REQUEST },
    );
  }
}
