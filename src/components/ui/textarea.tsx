/**
 * Textarea Component
 *
 * A styled textarea component that provides consistent form input styling across
 * the application. Part of the shadcn/ui component system.
 *
 * Design System Features:
 * - Automatic height adjustment with `field-sizing-content` (CSS property)
 * - Minimum height of 4rem (min-h-16) for comfortable text entry
 * - Consistent border and shadow styling with other form controls
 * - Responsive text sizing (base on mobile, sm on desktop)
 * - Dark mode support via CSS custom properties
 *
 * Accessibility:
 * - Semantic textarea element preserves native behavior
 * - Keyboard focus indicators with visible ring states
 * - ARIA invalid state support with destructive styling
 * - Disabled state reduces opacity and changes cursor
 * - Placeholder text uses muted foreground color
 *
 * Styling Approach:
 * - Uses Tailwind utility classes for all styling
 * - CSS custom properties (--input, --ring, etc.) enable theme customization
 * - Focus state adds 3px ring with 50% opacity for subtlety
 * - Invalid state (aria-invalid) shows destructive border and ring
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Textarea placeholder="Enter your message..." />
 *
 * // Controlled with state
 * <Textarea
 *   value={message}
 *   onChange={(e) => setMessage(e.target.value)}
 *   placeholder="Type here..."
 * />
 *
 * // With validation error
 * <Textarea
 *   aria-invalid={hasError}
 *   placeholder="Enter valid email..."
 * />
 *
 * // Custom styling
 * <Textarea
 *   className="min-h-32 resize-none"
 *   placeholder="Fixed height textarea"
 * />
 * ```
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Textarea Component
 *
 * Renders a styled textarea element with automatic height adjustment and
 * comprehensive focus/validation states.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML textarea attributes (value, onChange, placeholder, rows, etc.)
 *
 * Key Styling Features:
 * - `field-sizing-content`: Modern CSS property that auto-sizes the textarea based on content
 * - `min-h-16`: Ensures minimum 4rem height for usability
 * - `transition-[color,box-shadow]`: Smooth transitions for focus/validation states
 * - `data-slot="textarea"`: Enables CSS selector targeting for custom styling
 *
 * State Styling:
 * - Default: Transparent background with input border color
 * - Focus: Ring appears with border color change
 * - Invalid: Red/destructive border and ring (via aria-invalid attribute)
 * - Disabled: Cursor changes to not-allowed, opacity reduced to 50%
 * - Dark mode: Background becomes semi-transparent input color
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
