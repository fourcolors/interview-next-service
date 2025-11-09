/**
 * General utility functions for the application.
 *
 * This module provides common utility functions used throughout the codebase,
 * primarily focused on CSS class manipulation for Tailwind CSS.
 *
 * Key exports:
 * - cn: Conditional class name merger for Tailwind CSS
 *
 * Dependencies:
 * - clsx: For conditional class name construction
 * - tailwind-merge: For intelligent Tailwind class merging
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines and merges CSS class names intelligently.
 *
 * This utility combines clsx and tailwind-merge to handle conditional class names
 * while resolving Tailwind CSS class conflicts. It's the recommended way to apply
 * conditional styles throughout the application.
 *
 * @param inputs - Variable number of class values (strings, objects, arrays, etc.)
 * @returns A merged string of class names with conflicts resolved
 *
 * @example
 * // Basic usage with conditional classes
 * cn('px-4 py-2', isActive && 'bg-blue-500', 'rounded')
 * // Returns: 'px-4 py-2 bg-blue-500 rounded'
 *
 * @example
 * // Tailwind class conflicts are resolved (last value wins)
 * cn('px-2 px-4', 'py-2')
 * // Returns: 'px-4 py-2' (px-2 is removed)
 *
 * @example
 * // Object syntax for conditional classes
 * cn('base-class', {
 *   'text-red-500': hasError,
 *   'text-green-500': isSuccess
 * })
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
