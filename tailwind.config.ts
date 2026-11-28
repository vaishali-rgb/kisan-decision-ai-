import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#245C43",
          deep: "#1A4432",
          light: "#2E7556",
        },
        sage: {
          DEFAULT: "#A8C5A5",
          light: "#EAF2EA",
          dark: "#789B75",
        },
        warm: {
          bg: "#F8F8F2",
          card: "#FFFFFF",
          border: "#E5ECE4",
        },
        accent: {
          yellow: "#E8C76A",
          yellowLight: "#FBF5DF",
          amber: "#D97706",
        },
        charcoal: {
          DEFAULT: "#1F2923",
          muted: "#4D5C52",
          light: "#78877E",
        },
        kisan: {
          forest: "#245C43",
          leaf: "#3B9E6F",
          dark: "#1A4432",
          cream: "#F8F8F2",
          white: "#FFFFFF",
          beige: "#F2F4EC",
          navy: "#1F2923",
          amber: "#E8C76A",
          red: "#D9534F",
          green: "#245C43",
          "green-light": "#A8C5A5",
          "green-bg": "#F8F8F2",
          gold: "#E8C76A",
          "gold-light": "#FBF5DF",
          earth: "#78350F",
          sky: "#0EA5E9",
          "sky-light": "#E0F2FE",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "mic-ring": "mic-ring 1.5s ease-out infinite",
        "fade-up": "fade-up 0.5s ease-out forwards",
        "slide-in": "slide-in 0.4s ease-out forwards",
      },
      keyframes: {
        "mic-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
