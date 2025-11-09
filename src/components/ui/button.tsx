/**
 * Button Component
 *
 * A flexible, accessible button component built with class-variance-authority (CVA)
 * for type-safe variant management. Part of the shadcn/ui component system.
 *
 * Design System Features:
 * - 6 visual variants (default, destructive, outline, secondary, ghost, link)
 * - 6 size options (default, sm, lg, icon, icon-sm, icon-lg)
 * - Built-in focus states with ring styling
 * - Automatic icon sizing and spacing
 * - Dark mode support via CSS custom properties
 *
 * Accessibility:
 * - Keyboard focus indicators with visible ring states
 * - Disabled state prevents interaction and reduces opacity
 * - ARIA invalid state support with destructive ring styling
 * - Semantic button element by default
 *
 * Advanced Usage:
 * - Use `asChild` prop to render as a different element (e.g., <Link>)
 * - Icons automatically sized to 16px (size-4) unless custom class provided
 * - Buttons with icons get adjusted padding via `has-[>svg]:` modifier
 *
 * @example
 * ```tsx
 * // Standard button
 * <Button variant="default" size="default">Click me</Button>
 *
 * // Destructive action
 * <Button variant="destructive">Delete</Button>
 *
 * // Icon button
 * <Button variant="outline" size="icon">
 *   <TrashIcon />
 * </Button>
 *
 * // As a link with Next.js
 * <Button asChild>
 *   <Link href="/dashboard">Go to Dashboard</Link>
 * </Button>
 * ```
 */

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button variant styles using class-variance-authority (CVA)
 *
 * Base styles include:
 * - Flexbox layout with gap-2 for icon spacing
 * - Rounded corners and transition animations
 * - Disabled state handling (pointer-events-none, reduced opacity)
 * - Automatic icon sizing with SVG selector
 * - Focus ring with 3px ring and customizable colors
 * - ARIA invalid state with destructive border and ring
 *
 * Variants are combined via the `cn()` utility to merge Tailwind classes.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      /**
       * Visual style variants
       *
       * - default: Primary brand color with hover state
       * - destructive: Red/error color for dangerous actions (delete, remove)
       * - outline: Bordered button with subtle background, adapts to dark mode
       * - secondary: Muted secondary color for less prominent actions
       * - ghost: Transparent background, shows background on hover only
       * - link: Text-only styling with underline on hover
       */
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      /**
       * Size variants
       *
       * Text buttons (default, sm, lg):
       * - Adjust height, padding, and border radius
       * - Reduced padding when button contains an icon via `has-[>svg]:` selector
       *
       * Icon-only buttons (icon, icon-sm, icon-lg):
       * - Square dimensions (size-9, size-8, size-10)
       * - No text, designed for single icon content
       */
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * Button Component
 *
 * Renders a button element with variant-based styling. Supports polymorphic
 * rendering via the `asChild` prop using Radix UI's Slot component.
 *
 * @param variant - Visual style variant
 * @param size - Size variant
 * @param asChild - When true, merges props into child element instead of rendering a button
 * @param className - Additional CSS classes to merge with variant styles
 * @param props - Standard HTML button attributes (onClick, disabled, type, etc.)
 *
 * Component Rendering:
 * - By default renders as <button> element
 * - When `asChild` is true, renders as Radix Slot which merges props with the single child
 * - All buttons include `data-slot="button"` for CSS selector targeting
 */
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
