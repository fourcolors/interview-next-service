/**
 * Questionnaire Prompt Builder Page
 *
 * This server component page allows interviewers to create and edit interview prompts
 * that the AI agent will use during interview calls. The page fetches any existing
 * prompt from storage and passes it to the client-side form component.
 *
 * User Flow:
 * 1. Interviewer navigates to /questionnaire-prompt-builder
 * 2. Server fetches existing prompt (if any) via getPrompt server action
 * 3. PromptForm client component is rendered with initial prompt data
 * 4. User can edit and save prompts via the form interface
 *
 * Technical Details:
 * - This is a server component that performs async data fetching
 * - Marked as dynamic to prevent build-time caching (prompts change at runtime)
 * - Data fetching happens on each page load to ensure fresh prompt data
 * - Delegates UI rendering to PromptForm client component
 *
 * Dependencies:
 * - getPrompt() - Server action that fetches prompt from API
 * - PromptForm - Client component with form state and save functionality
 * - NEXT_CONFIG.DYNAMIC_FORCE - Constant for 'force-dynamic' export config
 */

import { getPrompt } from "./actions";
import { PromptForm } from "./prompt-form";
import { NEXT_CONFIG } from "@/lib/constants";

/**
 * Dynamic rendering configuration
 * Forces this page to be dynamically rendered on each request rather than
 * statically generated at build time, ensuring fresh prompt data
 */
export const dynamic = NEXT_CONFIG.DYNAMIC_FORCE;

/**
 * QuestionnairePromptBuilder Component
 *
 * Async server component that fetches prompt data and renders the form.
 */
export default async function QuestionnairePromptBuilder() {
  const data = await getPrompt();
  const initialPrompt = data?.prompt || "";

  return <PromptForm initialPrompt={initialPrompt} />;
}
