/**
 * Shared style variables for CSS-in-JS implementation
 *
 * This file contains reusable style constants that can be imported
 * across components to ensure consistent styling.
 */

/**
 * Color palette
 */
export const colors = {
  // Text colors
  textPrimary: '#1f2937',
  textSecondary: '#374151',
  textMuted: '#6b7280',
  textDisabled: '#9ca3af',

  // Background colors
  bgWhite: '#ffffff',
  bgLight: '#f9fafb',
  bgDisabled: '#f3f4f6',
  bgHover: '#f3f4f6',

  // Border colors
  border: '#d1d5db',
  borderFocus: '#3b82f6',
  borderError: '#ef4444',

  // Accent colors
  primary: '#3b82f6',
  primaryHover: '#2563eb',
  danger: '#ef4444',

  // Focus ring
  focusRing: 'rgba(59, 130, 246, 0.25)',
} as const;

/**
 * Spacing scale (in rem)
 */
export const spacing = {
  xs: '0.125rem',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
} as const;

/**
 * Font sizes
 */
export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
} as const;

/**
 * Font weights
 */
export const fontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
} as const;

/**
 * Border radius values
 */
export const borderRadius = {
  sm: '2px',
  default: '4px',
  md: '6px',
  lg: '8px',
} as const;

/**
 * Common transition values
 */
export const transitions = {
  fast: '0.1s ease',
  base: '0.15s ease',
  slow: '0.2s ease',
} as const;

/**
 * Line heights
 */
export const lineHeights = {
  tight: '1.25',
  base: '1.5',
  relaxed: '1.75',
} as const;

/**
 * Box shadows
 */
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  focus: '0 0 0 2px',
} as const;

/**
 * Common form field styles
 */
export const formFieldStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: spacing.sm,
  },
  label: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  requiredIndicator: {
    color: colors.danger,
    marginLeft: spacing.xs,
  },
  errorMessage: {
    fontSize: fontSizes.xs,
    color: colors.danger,
  },
} as const;
