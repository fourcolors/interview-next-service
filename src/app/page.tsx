/**
 * Home Page - Application Entry Point
 *
 * Modern hero landing page for the Interview AI Service application.
 * Features a glassmorphic design with neutral tones.
 *
 * Design approach:
 * - Hero-focused layout with centered content
 * - Glassmorphism styling with backdrop blur and subtle gradients
 * - Modern, playful tone with clean typography
 * - Single call-to-action to the builder
 *
 * Dependencies:
 * - Next.js Link for client-side navigation
 * - shadcn/ui Button component
 * - APP_ROUTES constants for type-safe routing
 */

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/lib/constants";

/**
 * Home Component
 *
 * Renders a modern hero landing page with glassmorphic design.
 * This is a server component (default in Next.js App Router).
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center px-4 overflow-hidden">
      {/* Subtle animated gradient orbs for depth */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl animate-pulse delay-700" />

      {/* Hero Card */}
      <div className="relative z-10 max-w-3xl w-full">
        <div className="backdrop-blur-xl bg-white/40 dark:bg-black/40 rounded-3xl border border-white/60 dark:border-white/10 p-12 md:p-16 text-center space-y-8">
          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-gray-100 dark:to-gray-300 bg-clip-text text-transparent leading-tight">
              Build Better Interviews
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto">
              Craft thoughtful interview prompts and let AI handle the conversation.
              It's like having a co-pilot for your hiring process.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="px-4 py-2 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur border border-gray-200/50 dark:border-gray-700/50">
              ✨ AI-Powered
            </span>
            <span className="px-4 py-2 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur border border-gray-200/50 dark:border-gray-700/50">
              🎙️ Live Audio
            </span>
            <span className="px-4 py-2 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur border border-gray-200/50 dark:border-gray-700/50">
              ⚡ Real-time
            </span>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <Link href={APP_ROUTES.QUESTIONNAIRE_BUILDER}>
              <Button
                size="lg"
                className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                Create Your First Interview
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
