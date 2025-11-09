import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    prompt: 'This is a placeholder prompt for the interview agent.',
  });
}
