import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B0E13",
          900: "#11151C",
          800: "#1A2029",
          700: "#252C38",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F5F7FA",
          sunken: "#EEF1F5",
        },
        line: "#E4E8EE",
        brand: {
          50: "#EEFBF7",
          100: "#D3F5EA",
          400: "#2FBF9B",
          500: "#149E85",
          600: "#0D7F6C",
          700: "#0A6456",
        },
        accent: {
          lime: "#8FD35C",
          amber: "#E8A63B",
          rose: "#E2594F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.10)",
        pop: "0 12px 32px -8px rgba(15,23,42,0.18)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        rise: "rise 0.45s cubic-bezier(0.16,1,0.3,1) both",
        shimmer: "shimmer 1.8s infinite linear",
        pulseDot: "pulseDot 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
