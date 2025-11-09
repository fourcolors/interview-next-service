import { NextResponse } from "next/server";
import type { CreatePromptRequest, Prompt } from "@/lib/storage";
import { prompts } from "@/lib/storage";
import { HTTP_STATUS, ERROR_MESSAGES } from "@/lib/constants";

// Returns the last prompt created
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
