import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF3D00",   // Neon Orange
        secondary: "#00E5FF", // Cyan
        accent: "#FFD600",    // Yellow
        dark: "#0F0F0F",      // Background
        card: "#1E1E1E",      // Card BG
      },
      fontFamily: {
        heading: ['var(--font-poppins)'],
        body: ['var(--font-inter)'],
      },
      boxShadow: {
        'neon-primary': '0 0 10px rgba(255, 61, 0, 0.5), 0 0 20px rgba(255, 61, 0, 0.3)',
        'neon-secondary': '0 0 10px rgba(0, 229, 255, 0.5), 0 0 20px rgba(0, 229, 255, 0.3)',
      }
    },
  },
  plugins: [],
};
export default config;