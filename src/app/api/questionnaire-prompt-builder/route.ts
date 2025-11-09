import { NextResponse } from "next/server";
import type { CreatePromptRequest, Prompt } from "@/lib/storage";
import { prompts } from "@/lib/storage";

// Returns the last prompt created
export async function GET() {
  // Get the last prompt in the list
  const lastPrompt = prompts[prompts.length - 1];

  if (!lastPrompt) {
    return NextResponse.json(
      { error: "No prompts available" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    prompt: lastPrompt.prompt,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreatePromptRequest;

    // Validate request body
    if (!body.id || typeof body.id !== "string") {
      return NextResponse.json(
        { error: "Invalid or missing id" },
        { status: 400 },
      );
    }

    if (!body.prompt || typeof body.prompt !== "string") {
      return NextResponse.json(
        { error: "Invalid or missing prompt" },
        { status: 400 },
      );
    }

    // Create prompt with createdAt timestamp
    const newPrompt: Prompt = {
      id: body.id,
      prompt: body.prompt,
      createdAt: new Date(),
    };

    // Add to in-memory storage
    prompts.push(newPrompt);

    return NextResponse.json(newPrompt, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to parse request body" },
      { status: 400 },
    );
  }
}
