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
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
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
                rows={12}
                className="font-mono text-sm"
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

            <div className="flex items-center gap-4">
              <Button
                onClick={handleSave}
                disabled={isPending || !prompt.trim() || !hasChanged}
              >
                {isPending ? "Saving..." : "Save Prompt"}
              </Button>

              <Button
                variant="outline"
                onClick={() => router.push(APP_ROUTES.CALL)}
                disabled={!savedPrompt}
              >
                Test Interview
              </Button>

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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
