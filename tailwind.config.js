/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Terminal / Tokyo-night inspired palette
        ink: {
          DEFAULT: "#0a0e14", // page background
          800: "#0d121b",
          700: "#111824",
          600: "#161f2e",
        },
        surface: "#0f1620",
        line: "#1d2738",
        mute: "#8b98ad",
        soft: "#c6d0dd",
        bright: "#e6edf5",
        accent: {
          DEFAULT: "#22d3ee", // neon cyan
          soft: "#67e8f9",
          deep: "#0891b2",
        },
        term: "#4ade80", // terminal green
        signal: "#a78bfa", // accent purple (sparingly)
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.15), 0 0 40px -10px rgba(34,211,238,0.35)",
        "glow-green": "0 0 0 1px rgba(74,222,128,0.15), 0 0 40px -10px rgba(74,222,128,0.3)",
        card: "0 10px 40px -15px rgba(0,0,0,0.7)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
};
