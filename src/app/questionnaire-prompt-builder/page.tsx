/**
 * Server component for editing interview prompts. Fetches existing prompt
 * and renders the form for creating/editing prompts.
 */

import { getPrompt } from "./actions";
import { PromptForm } from "./prompt-form";

export const dynamic = 'force-dynamic';
export default async function QuestionnairePromptBuilder() {
  const data = await getPrompt();
  const initialPrompt = data?.prompt || "";

  return <PromptForm initialPrompt={initialPrompt} />;
}
