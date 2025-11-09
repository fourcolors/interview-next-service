"use client";

import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPrompt, createPrompt } from "./actions";

export default function QuestionnairePromptBuilder() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [savedPrompt, setSavedPrompt] = useState("");
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [isLoading, setIsLoading] = useState(true);

  const hasChanged = prompt !== savedPrompt;

  // Load the current prompt on mount
  useEffect(() => {
    const loadCurrentPrompt = async () => {
      try {
        const data = await getPrompt();
        setPrompt(data.prompt);
        setSavedPrompt(data.prompt);
      } catch (error) {
        console.error("Error loading prompt:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCurrentPrompt();
  }, []);

  const handleSave = async () => {
    if (!prompt.trim() || !hasChanged) return;

    setSaveStatus("idle");

    startTransition(async () => {
      try {
        await createPrompt(prompt);
        setSaveStatus("success");
        setSavedPrompt(prompt);
        setTimeout(() => setSaveStatus("idle"), 3000);
      } catch (error) {
        console.error("Error saving prompt:", error);
        setSaveStatus("error");
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Loading...
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
                onClick={() => router.push("/call")}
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
