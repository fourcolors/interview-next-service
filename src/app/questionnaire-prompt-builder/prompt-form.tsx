/**
 * Client form for editing interview prompts with save status feedback
 * and navigation to test the interview.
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

export function PromptForm({ initialPrompt }: PromptFormProps) {
  const router = useRouter();
  const [prompt, setPrompt] = useState(initialPrompt);
  const [savedPrompt, setSavedPrompt] = useState(initialPrompt);
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const hasChanged = prompt !== savedPrompt;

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
