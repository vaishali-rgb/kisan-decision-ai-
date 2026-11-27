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
        kisan: {
          forest: "#145A3A",
          leaf: "#299B62",
          dark: "#0C3D2B",
          cream: "#FAF9F4",
          white: "#FFFFFF",
          beige: "#F1EFE5",
          navy: "#172338",
          amber: "#E9A23B",
          red: "#D9534F",
          green: "#145A3A",
          "green-light": "#299B62",
          "green-bg": "#FAF9F4",
          gold: "#E9A23B",
          "gold-light": "#FEF3C7",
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
