import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#06070b",
        obsidian: "#0b0c10",
        gold: "#d6b56d",
        "gold-2": "#f3e6c6",
        ash: "#a8acb4",
        bruise: "#131425",
      },
      boxShadow: {
        glow: "0 0 0.75rem rgba(214, 181, 109, 0.25)",
        glow2: "0 0 2.25rem rgba(214, 181, 109, 0.22)",
      },
      backgroundImage: {
        "radial-ink": "radial-gradient(1200px circle at 50% -20%, rgba(214,181,109,0.18), rgba(6,7,11,0) 55%)",
        "grain": "url('/grain.png')",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        shimmer: { "0%": { transform: "translateX(-30%)" }, "100%": { transform: "translateX(130%)" } },
        drift: { "0%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" }, "100%": { transform: "translateY(0px)" } },
        pulseGlow: { "0%,100%": { opacity: "0.35" }, "50%": { opacity: "0.7" } },
      },
      animation: {
        shimmer: "shimmer 1.9s linear infinite",
        drift: "drift 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
