export const Colors = {
  primary: {
    500: "#f59e0b",
    600: "#f97316",
  },
  accent: {
    red: "#ef4444",
  },
  bg: {
    primary: "#111111",
    secondary: "#1a1a1a",
    tertiary: "#171717",
  },
  border: {
    default: "#262626",
    active: "#404040",
  },
  text: {
    primary: "#fafafa",
    secondary: "#d4d4d4",
    tertiary: "#a3a3a3",
    muted: "#737373",
    disabled: "#525252",
  },
} as const;

export const Gradients = {
  primary: ["#f59e0b", "#f97316"] as const,
  brand: ["#f59e0b", "#f97316", "#ef4444"] as const,
};
