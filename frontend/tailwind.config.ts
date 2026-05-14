import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        matte: "#0B0C0F",
        charcoal: "#14161A",
        graphite: "#1C1F26",
        "silver-gray": "#A7AFBE",
        offwhite: "#ECEFF4",
        danger: "#E53935",
        aiblue: "#4B8BFF"
      },
      boxShadow: {
        premium: "0 10px 40px rgba(0,0,0,.35)"
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.03)", opacity: "0.85" }
        },
        riseIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "rise-in": "riseIn .45s ease-out both"
      }
    }
  },
  plugins: []
} satisfies Config;
