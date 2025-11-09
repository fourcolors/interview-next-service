import { NextResponse } from "next/server";
import type { CreatePromptRequest, Prompt } from "@/lib/storage";
import { prompts } from "@/lib/storage";

// Returns a prompt by ID from query params, defaults to the last prompt created
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const promptId = searchParams.get("id");

  let selectedPrompt: Prompt | undefined;

  if (promptId) {
    // Find prompt by ID
    selectedPrompt = prompts.find((p) => p.id === promptId);

    if (!selectedPrompt) {
      return NextResponse.json(
        { error: `Prompt with id '${promptId}' not found` },
        { status: 404 },
      );
    }
  } else {
    // Default to the last prompt in the list
    selectedPrompt = prompts[prompts.length - 1];

    if (!selectedPrompt) {
      return NextResponse.json(
        { error: "No prompts available" },
        { status: 404 },
      );
    }
  }

  return NextResponse.json({
    prompt: selectedPrompt.prompt,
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
