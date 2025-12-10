import { scale, verticalScale } from "@/utils/styling";

// --- MODERN & CLEAN LIGHT MODE COLOR PALETTE (Revised Neutrals) ---
export const colors = {
  // Primary Color: Strong, sophisticated blue (Unchanged)
  primary: "#1d4ed8",
  primaryLight: "#3b82f6",
  primaryDark: "#1e3a8a",

  // Text Colors (Unchanged)
  text: "#0f172a",
  textLight: "#475569",
  textLighter: "#64748b",

  // Base Colors (Unchanged)
  white: "#ffffff",
  black: "#000000",

  // Utility/Status Colors (Unchanged)
  rose: "#ef4444",
  green: "#22c55e",

  // Neutral/Grayscale Scale (LIGHTER PLATES ADJUSTED)
  // LOW numbers are LIGHT, HIGH numbers are DARK.
  neutral50: "#ffffff", // Pure White (MAIN SCREEN BACKGROUND - Cleaner, brighter)
  neutral100: "#f9fafb", // Near-White (Card/Container Backgrounds - Very subtle lift)
  neutral200: "#f3f4f6", // Lightest Gray (Light Borders/Dividers - Cleaner look)
  neutral300: "#e5e7eb", // Light Gray (Input borders/disabled background)

  // Darker shades remain the same (consistent with your desired text/accent colors)
  neutral350: "#94a3b8", // Slate 400
  neutral400: "#64748b", // Slate 500
  neutral500: "#475569", // Slate 600
  neutral600: "#334155", // Slate 700
  neutral700: "#1e293b", // Slate 800
  neutral800: "#0f172a", // Slate 900 (Matches main 'text' color)
  neutral900: "#020617", // Slate 950 (Deepest dark color, used only for text/shadows)
};

// Spacing and Radius utilities remain the same as they are dimension-based.

export const spacingX = {
  _3: scale(3),
  _5: scale(5),
  _7: scale(7),
  _10: scale(10),
  _12: scale(12),
  _15: scale(15),
  _20: scale(20),
  _25: scale(25),
  _30: scale(30),
  _35: scale(35),
  _40: scale(40),
};

export const spacingY = {
  _5: verticalScale(5),
  _7: verticalScale(7),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _25: verticalScale(25),
  _30: verticalScale(30),
  _35: verticalScale(35),
  _40: verticalScale(40),
  _50: verticalScale(50),
  _60: verticalScale(60),
};

export const radius = {
  _3: verticalScale(3),
  _6: verticalScale(6),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _30: verticalScale(30),
};
