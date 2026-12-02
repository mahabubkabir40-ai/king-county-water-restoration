import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#06141C",
          900: "#0B202C",
          800: "#14303F",
          700: "#244354",
        },
        stonebg: {
          50: "#F6F7F5",
          100: "#ECEFED",
          200: "#DCE2DF",
        },
        emergency: {
          600: "#D94E14",
          700: "#B83E0D",
          500: "#EA5E24",
          50: "#FBF5F1",
        },
        tide: {
          600: "#0E6BA8",
          700: "#0B5587",
          50: "#F0F6FA",
        },
      },
    },
  },
  plugins: [],
};

export default config;
