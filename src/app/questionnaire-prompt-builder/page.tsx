import { getPrompt } from "./actions";
import { PromptForm } from "./prompt-form";

// Mark this page as dynamic to avoid build-time fetch issues
export const dynamic = "force-dynamic";

export default async function QuestionnairePromptBuilder() {
  const data = await getPrompt();
  const initialPrompt = data?.prompt || "";

  return <PromptForm initialPrompt={initialPrompt} />;
}
