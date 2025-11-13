// src/constant/color.js

// Light theme
export const LIGHT_THEME = {
  primary: "#FF8A3D",      // Main color (orange)
  orangeLight: "#FFE6D7",
  red: "#CC4747",
  blue: "#0D47A1",
  green: "#10B981",
  yellow: "#F59E0B",
  pink: "#F386B9",
  sky: "#51C8FF",
  cyan: "#4fafaaff",


  bg: "#FFFFFF",           // Background
  text: "#1F2937",         // Main text
  muted: "#6B7280",        // Secondary text
  white: "#FFFFFF",
  black: "#000000",
  border: "#E5E7EB",
  foreground: "#FF8A3D",   // Accent color

  gray: {
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827"
  }
}

// Dark theme
export const DARK_THEME = {
  primary: "#FF8A3D",       // Keep primary same (orange)
  orangeLight: "#332219",
  red: "#CC4747",
  blue: "#3B82F6",
  green: "#34D399",
  yellow: "#FBBF24",
  pink: "#F59AC9",
  sky: "#6BD4FF",
   cyan: "#4fafaaff",

  bg: "#0F172A",            // Dark background
  text: "#F1F5F9",          // Light text
  muted: "#94A3B8",         // Secondary text
  white: "#1E293B",         // Dark surface
  black: "#FFFFFF",         // Inverted
  border: "#334155",
  foreground: "#FF8A3D",
  // Accent color

  gray: {
    100: "#1E293B",
    200: "#334155",
    300: "#475569",
    400: "#64748B",
    500: "#94A3B8",
    600: "#CBD5E1",
    700: "#E2E8F0",
    800: "#F1F5F9",
    900: "#F8FAFC"
  }
}

// Combined theme object
export const THEME = {
  light: LIGHT_THEME,
  dark: DARK_THEME
}

// Usage example:
// import { THEME } from '../../src/constant/color'
// THEME.light.primary -> "#FF8A3D"
// THEME.dark.bg -> "#0F172A"

export default THEME;
