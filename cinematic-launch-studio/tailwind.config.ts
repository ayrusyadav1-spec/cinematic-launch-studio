import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#06080f",
        "bg-soft": "#0c1222",
        ink: "#f8fbff",
        steel: "#95a3c3",
        neon: "#9de8ff",
        "neon-strong": "#5ad4ff"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glass: "0 10px 50px rgba(25, 80, 120, 0.25)",
        glow: "0 0 80px rgba(90, 212, 255, 0.25)"
      },
      backgroundImage: {
        "hero-grid": "radial-gradient(circle at 10% 10%, rgba(90, 212, 255, 0.12), transparent 35%), radial-gradient(circle at 90% 20%, rgba(255, 255, 255, 0.1), transparent 40%), linear-gradient(160deg, rgba(10, 18, 38, 0.95) 0%, rgba(6, 8, 15, 1) 60%)"
      }
    }
  },
  plugins: []
};

export default config;
