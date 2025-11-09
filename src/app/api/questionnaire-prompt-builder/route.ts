import { NextResponse } from "next/server";

// Types
type Prompt = {
  id: string;
  prompt: string;
  createdAt: Date;
};

type CreatePromptRequest = {
  id: string;
  prompt: string;
};

// In-memory storage
const prompts: Prompt[] = [];

// Adding a basic prompt to test out the full flow before working on the UI
export async function GET() {
  return NextResponse.json({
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
