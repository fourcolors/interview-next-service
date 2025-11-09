/**
 * Card Component System
 *
 * A composable card component system for creating structured content containers.
 * Part of the shadcn/ui component system. Cards are composed of multiple sub-components
 * that work together to create consistent layouts.
 *
 * Component Hierarchy:
 * ```
 * Card
 * ├── CardHeader
 * │   ├── CardTitle
 * │   ├── CardDescription
 * │   └── CardAction (optional)
 * ├── CardContent
 * └── CardFooter (optional)
 * ```
 *
 * Design System Features:
 * - Consistent spacing (6rem gap between sections)
 * - Rounded corners (rounded-xl) with subtle shadows
 * - Automatic grid layout in header for title/description/actions
 * - Container queries (@container) for responsive header layouts
 * - Dark mode support via CSS custom properties
 *
 * Accessibility:
 * - Semantic HTML structure with divs (use appropriate ARIA roles when needed)
 * - Proper heading hierarchy with CardTitle
 * - Text contrast via theme color variables
 *
 * Layout Approach:
 * - Flexbox column layout with gap-6 spacing
 * - Horizontal padding (px-6) applied to each section
 * - Border utilities (.border-b, .border-t) can be added to sections for dividers
 * - CardAction uses CSS Grid positioning to align top-right
 *
 * @example
 * ```tsx
 * // Basic card
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description text</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     <p>Main content goes here</p>
 *   </CardContent>
 * </Card>
 *
 * // Card with action button
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Settings</CardTitle>
 *     <CardDescription>Manage your preferences</CardDescription>
 *     <CardAction>
 *       <Button variant="outline" size="sm">Edit</Button>
 *     </CardAction>
 *   </CardHeader>
 *   <CardContent>
 *     {/* Settings content *\/}
 *   </CardContent>
 * </Card>
 *
 * // Card with footer
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Confirmation</CardTitle>
 *   </CardHeader>
 *   <CardContent>
 *     <p>Are you sure you want to proceed?</p>
 *   </CardContent>
 *   <CardFooter className="border-t">
 *     <Button variant="outline">Cancel</Button>
 *     <Button>Confirm</Button>
 *   </CardFooter>
 * </Card>
 * ```
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card - Root container component
 *
 * Creates the main card container with background, border, and shadow styling.
 * Uses flexbox column layout to stack child components vertically with consistent spacing.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 *
 * Styling:
 * - `bg-card`: Theme-aware background color
 * - `text-card-foreground`: Theme-aware text color
 * - `flex flex-col gap-6`: Vertical layout with 1.5rem spacing
 * - `rounded-xl`: Extra-large border radius (0.75rem)
 * - `shadow-sm`: Subtle shadow for depth
 */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  )
}

/**
 * CardHeader - Container for card title, description, and actions
 *
 * Uses CSS Grid to create a flexible layout that positions title, description,
 * and optional action button. When CardAction is present, creates a two-column
 * layout with the action aligned to the top-right.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 *
 * Grid Layout:
 * - Default: Single column with auto-sized rows
 * - With CardAction: Two columns [1fr auto] with action in top-right
 * - `@container/card-header`: Enables container queries for responsive behavior
 * - `has-data-[slot=card-action]:grid-cols-[1fr_auto]`: Grid columns only when action present
 *
 * Border Support:
 * - Add `className="border-b"` to create divider between header and content
 * - `[.border-b]:pb-6`: Adds bottom padding when border is present
 */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  )
}

/**
 * CardTitle - Primary heading for the card
 *
 * Displays the main title with semibold weight. Should typically be used within
 * CardHeader. Consider wrapping in an appropriate heading tag (h1-h6) for semantics.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 *
 * @example
 * ```tsx
 * <CardTitle>
 *   <h2>Dashboard Overview</h2>
 * </CardTitle>
 * ```
 */
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  )
}

/**
 * CardDescription - Secondary descriptive text
 *
 * Provides additional context or instructions below the CardTitle.
 * Uses muted foreground color to create visual hierarchy.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

/**
 * CardAction - Action button container (typically top-right)
 *
 * Positions interactive elements (buttons, icons) in the top-right corner of the
 * CardHeader. Uses CSS Grid positioning to align independent of title/description.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 *
 * Grid Positioning:
 * - `col-start-2`: Places in second column
 * - `row-span-2`: Spans both title and description rows
 * - `row-start-1`: Starts at first row
 * - `self-start justify-self-end`: Aligns to top-right of grid cell
 */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

/**
 * CardContent - Main content area
 *
 * Container for the primary card content. Receives horizontal padding to align
 * with header and footer.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

/**
 * CardFooter - Footer section for actions or metadata
 *
 * Typically contains action buttons or status information. Uses flexbox for
 * horizontal layout of child elements.
 *
 * @param className - Additional CSS classes to merge with base styles
 * @param props - Standard HTML div attributes
 *
 * Border Support:
 * - Add `className="border-t"` to create divider between content and footer
 * - `[.border-t]:pt-6`: Adds top padding when border is present
 *
 * @example
 * ```tsx
 * <CardFooter className="border-t gap-2">
 *   <Button variant="outline">Cancel</Button>
 *   <Button>Save Changes</Button>
 * </CardFooter>
 * ```
 */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
