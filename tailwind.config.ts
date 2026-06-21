import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          midnight: "#05110E", // Highly curated dark forest midnight
          "midnight-blue": "#0B132B", // Classic Deep Forest Midnight Navy
          gold: "#D4AF37",     // Premium Metallic Gold
          "gold-light": "#F3E5AB", // Champagne Gold
          cream: "#F9F6F0",    // Premium Cream typography
          linen: "#D4CDC3",    // Muted linen accent
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
