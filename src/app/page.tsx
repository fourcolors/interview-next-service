/**
 * Home Page - Application Entry Point
 *
 * This is the landing page for the Interview AI Service application, providing
 * navigation to two main user flows:
 *
 * 1. Interview Builder - For interviewers to create/edit prompts that the AI will use
 * 2. Join Interview - For interviewees to start an AI-conducted interview call
 *
 * User Experience:
 * - Displays a centered card with a clean, welcoming interface
 * - Two prominent action cards guide users to their respective workflows
 * - Uses shadcn/ui components for consistent styling
 *
 * Dependencies:
 * - Next.js Link for client-side navigation
 * - shadcn/ui components (Button, Card)
 * - APP_ROUTES constants for type-safe routing
 */

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_ROUTES } from "@/lib/constants";

/**
 * Home Component
 *
 * Renders the landing page with navigation options to both main application flows.
 * This is a server component (default in Next.js App Router).
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl mb-2">Interview AI Service</CardTitle>
          <p className="text-muted-foreground text-lg">
            Create interview prompts and conduct AI-powered interviews with
            LiveKit
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="border rounded-lg p-6 space-y-3">
              <h3 className="text-xl font-semibold">
                Interview Builder
              </h3>
              <p className="text-muted-foreground">
                For interviewers: Create and save interview prompts that the AI agent will use to conduct interviews.
              </p>
              <Link href={APP_ROUTES.QUESTIONNAIRE_BUILDER}>
                <Button className="w-full">Go to Builder</Button>
              </Link>
            </div>

            <div className="border rounded-lg p-6 space-y-3">
              <h3 className="text-xl font-semibold">Join Interview</h3>
              <p className="text-muted-foreground">
                For interviewees: Start a LiveKit call session with the AI interviewer.
              </p>
              <Link href={APP_ROUTES.CALL}>
                <Button className="w-full">Join Call</Button>
              </Link>
            </div>
          </div>

          <div className="pt-4 border-t text-center text-sm text-muted-foreground">
            Good luck with your interview! 🎤
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
