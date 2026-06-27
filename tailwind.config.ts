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
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        deep: "#050508",
        card: "#111118",
        elevated: "#1A1A24",
        input: "#0D0D14",
        primary: "#FFFFFF",
        secondary: "#D0CDD6",
        muted: "#9490A0",
        violet: "#7B5AFF",
        emerald: "#00D4AA",
        coral: "#FF6B6B",
        amber: "#FFB347",
        cyan: "#4ECDC4",
        line: "rgba(255,255,255,0.10)",
        "line-hover": "rgba(255,255,255,0.12)",
        cat: {
          work: "#7B5AFF",
          health: "#00D4AA",
          wellness: "#4ECDC4",
          social: "#FFB347",
        },
        zone: {
          "very-pleasant": "#00D4AA",
          pleasant: "#7B5AFF",
          "slightly-unpleasant": "#FFB347",
          unpleasant: "#FF6B6B",
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(123,90,255,0.15)",
        "glow-emerald": "0 0 20px rgba(0,212,170,0.15)",
        "glow-coral": "0 0 20px rgba(255,107,107,0.15)",
      },
      borderRadius: {
        card: "20px",
        btn: "14px",
        pill: "20px",
      },
    },
  },
  plugins: [],
};
export default config;
