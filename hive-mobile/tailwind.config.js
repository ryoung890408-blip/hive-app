/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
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
        txt: {
          primary: "#fafafa",
          secondary: "#d4d4d4",
          tertiary: "#a3a3a3",
          muted: "#737373",
          disabled: "#525252",
        },
      },
    },
  },
  plugins: [],
};
