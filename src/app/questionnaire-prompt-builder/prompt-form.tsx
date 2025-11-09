/**
 * Prompt Form Component
 *
 * Interactive client-side form for creating and editing interview prompts. This component
 * provides a rich editing experience with real-time validation, save status feedback,
 * and navigation to test the created prompts.
 *
 * User Experience:
 * 1. Form loads with existing prompt (if any) in a large textarea
 * 2. User can edit prompt text with character count feedback
 * 3. Save button is disabled until changes are made
 * 4. Save operation shows loading state and success/error feedback
 * 5. "Test Interview" button becomes enabled after successful save
 * 6. User can navigate to /call to test the prompt with the AI agent
 *
 * State Management:
 * - prompt: Current textarea value (controlled input)
 * - savedPrompt: Last successfully saved prompt (for change detection)
 * - isPending: React transition state for save operation
 * - saveStatus: Visual feedback ('idle', 'success', 'error')
 *
 * Key Features:
 * - Change detection: Compares current text with saved version
 * - Optimistic UI: Uses React transitions for smooth updates
 * - Auto-reset status: Success message disappears after timeout
 * - Form validation: Save disabled for empty or unchanged prompts
 * - Router integration: Refreshes page data after save
 * - Back navigation: Arrow button to return to home page
 *
 * Dependencies:
 * - createPrompt - Server action for saving prompt
 * - useRouter - Navigation and page refresh
 * - useTransition - Non-blocking state updates during save
 * - shadcn/ui components (Button, Textarea, Card)
 */

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createPrompt } from "./actions";
import { APP_ROUTES, TIMEOUTS } from "@/lib/constants";

interface PromptFormProps {
  initialPrompt: string;
}

/**
 * PromptForm Component
 *
 * @param initialPrompt - The existing prompt text from server (empty string if none exists)
 */
export function PromptForm({ initialPrompt }: PromptFormProps) {
  const router = useRouter();
  const [prompt, setPrompt] = useState(initialPrompt);
  const [savedPrompt, setSavedPrompt] = useState(initialPrompt);
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const hasChanged = prompt !== savedPrompt;

  /**
   * Save Handler
   *
   * Saves the current prompt text to the server via server action.
   *
   * Behavior:
   * - Early return if prompt is empty or unchanged
   * - Uses startTransition for non-blocking UI updates
   * - Updates save status for user feedback
   * - Refreshes router to sync server state
   * - Auto-resets success message after timeout
   * - Handles errors gracefully with error status
   */
  const handleSave = async () => {
    if (!prompt.trim() || !hasChanged) return;

    setSaveStatus("idle");

    startTransition(async () => {
      try {
        await createPrompt(prompt);
        setSaveStatus("success");
        setSavedPrompt(prompt);
        router.refresh();
        setTimeout(() => setSaveStatus("idle"), TIMEOUTS.SAVE_STATUS_RESET);
      } catch (error) {
        console.error("Error saving prompt:", error);
        setSaveStatus("error");
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full mx-auto space-y-6 py-12">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(APP_ROUTES.HOME)}
            className="cursor-pointer hover:bg-muted/50 transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">
              Questionnaire Prompt Builder
            </CardTitle>
            <p className="text-muted-foreground">
              Enter your interview questions or prompts below. The AI agent will
              use this to conduct the interview.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="prompt" className="block text-sm font-medium">
                Interview Prompt
              </label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="font-mono text-sm h-96 resize-none"
                placeholder="Enter your interview questions or prompts here..."
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {prompt.length} characters
                </p>
                {!hasChanged && savedPrompt && (
                  <p className="text-sm text-muted-foreground">✓ Saved</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-4">
          <Button
            onClick={handleSave}
            disabled={isPending || !prompt.trim() || !hasChanged}
            className="cursor-pointer disabled:cursor-not-allowed group"
          >
            <Save className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]" />
            {isPending ? "Saving..." : "Save Prompt"}
          </Button>

          <Link
            href={APP_ROUTES.CALL}
            target="_blank"
            rel="noopener noreferrer"
            className={savedPrompt ? "" : "pointer-events-none"}
          >
            <Button
              variant="outline"
              disabled={!savedPrompt}
              className="cursor-pointer disabled:cursor-not-allowed hover:bg-[oklch(0.88_0.018_120)] hover:text-[oklch(0.28_0.025_120)] dark:hover:bg-[oklch(0.32_0.022_130)] dark:hover:text-[oklch(0.92_0.008_125)] group"
            >
              <Mic className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]" />
              Test Interview
            </Button>
          </Link>

          {saveStatus === "success" && (
            <span className="text-green-600 text-sm font-medium">
              ✓ Saved successfully
            </span>
          )}

          {saveStatus === "error" && (
            <span className="text-destructive text-sm font-medium">
              ✗ Failed to save
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
