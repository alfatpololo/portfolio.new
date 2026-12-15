import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        charcoal: "#0c0c0c",
        surface: "#1f1f1f",
        line: "#363636",
        muted: "#828282",
        accent: {
          DEFAULT: "#4ADE80",
          dim: "#14ad4d",
          blue: "#578cff",
          yellow: "#d6af42",
        },
      },
      fontFamily: {
        heading: ["Manrope", "Inter", "sans-serif"],
        body: ['"DM Sans"', "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        block: "40px",
        pill: "999px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
