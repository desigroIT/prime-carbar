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
        primary: {
          DEFAULT: "#4a7c59",
          alpha: "rgba(74, 124, 89, 0.8)",
          light: "#84b59f",
          accent: "#a3c9a8",
        },
        dark: {
          bg: "#3B4427",
          text: "#ffffff",
        },
        light: {
          bg: "#3B4427",
          text: "#ffffff",
        },
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(74, 124, 89, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(74, 124, 89, 0.8)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1) translateY(0)" },
          "50%": { transform: "scale(1.1) translateY(-10px)" },
          "100%": { transform: "scale(1) translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out",
        "slide-in": "slide-in 0.4s ease-out",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "ken-burns": "ken-burns 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
