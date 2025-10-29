import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./styles/**/*.{css,ts}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "2rem",
        "2xl": "3rem"
      }
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        display: ["var(--font-display)", ...fontFamily.sans],
        persian: ["var(--font-persian)", ...fontFamily.sans]
      },
      colors: {
        base: {
          DEFAULT: "#F7F7F5",
          900: "#121212",
          700: "#2C2C27",
          500: "#8C8C84",
          200: "#E5E5DE"
        },
        terracotta: "#D86E4D",
        emerald: "#146A63",
        brass: "#BFA45A"
      },
      backgroundImage: {
        "mesh-soft":
          "radial-gradient(120% 120% at 20% 20%, rgba(216,110,77,0.18) 0%, transparent 60%), radial-gradient(120% 120% at 80% 0%, rgba(20,106,99,0.12) 0%, transparent 60%)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 400ms ease-out both"
      }
    }
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};

export default config;
