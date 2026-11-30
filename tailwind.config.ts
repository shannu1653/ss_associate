22
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "380px",
      },
      colors: {
        petrol: {
          900: "#0B1F22",
          DEFAULT: "#102D32",
          primary: "#102D32",
          secondary: "#24464A",
          light: "#31585D",
        },
        navy: {
          900: "#0B1F22",
          DEFAULT: "#102D32",
          primary: "#102D32",
          secondary: "#24464A",
          light: "#31585D",
        },
        gold: {
          light: "#E2CA94",
          DEFAULT: "#C5A15D",
          dark: "#8B651B",
          deep: "#7C5C1A",
        },
        ivory: {
          DEFAULT: "#F4F0E8",
          light: "#FAF8F5",
          dark: "#E8E2D5",
        },
        dark: {
          text: "#182527",
          heading: "#102D32",
        },
        muted: {
          DEFAULT: "#5A7270",
          light: "#7B9290",
          dark: "#3F5452",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 10px 30px -10px rgba(16, 45, 50, 0.08), 0 4px 6px -2px rgba(16, 45, 50, 0.04)",
        "luxury-lg": "0 20px 40px -15px rgba(16, 45, 50, 0.12), 0 8px 12px -4px rgba(16, 45, 50, 0.06)",
        "gold-glow": "0 0 25px -5px rgba(197, 161, 93, 0.25)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E2CA94 0%, #C5A15D 50%, #A6823F 100%)",
        "petrol-gradient": "linear-gradient(135deg, #102D32 0%, #24464A 100%)",
        "navy-gradient": "linear-gradient(135deg, #102D32 0%, #24464A 100%)",
        "dark-gradient": "linear-gradient(180deg, #102D32 0%, #0B1F22 100%)",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
