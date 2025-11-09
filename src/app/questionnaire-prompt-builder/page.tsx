import { getPrompt } from "./actions";
import { PromptForm } from "./prompt-form";
import { NEXT_CONFIG } from "@/lib/constants";

// Mark this page as dynamic to avoid build-time fetch issues
export const dynamic = NEXT_CONFIG.DYNAMIC_FORCE;

export default async function QuestionnairePromptBuilder() {
  const data = await getPrompt();
  const initialPrompt = data?.prompt || "";

  return <PromptForm initialPrompt={initialPrompt} />;
}
