import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        nebula: {
          DEFAULT: "#6A5ACD",
          100: "#0E0B2B",
          200: "#1B173D",
          300: "#282352",
          400: "#433C7A",
          500: "#6A5ACD",
          600: "#8474F5",
          700: "#A79CFF",
          800: "#C8C0FF",
          900: "#E8E5FF"
        },
        plasma: "#00F5FF",
        aurora: "#FF2E88"
      },
      fontFamily: {
        sans: ["'Space Grotesk'", "var(--font-inter)"],
        display: ["'Michroma'", "'Space Grotesk'", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 245, 255, 0.35)",
        plasma: "0 0 60px rgba(255, 46, 136, 0.35)"
      },
      backgroundImage: {
        "starfield": "radial-gradient(circle at 20% 20%, rgba(0,245,255,0.08), transparent 55%), radial-gradient(circle at 80% 0%, rgba(255,46,136,0.12), transparent 45%), radial-gradient(circle at 50% 100%, rgba(106,90,205,0.18), transparent 60%)",
        "grid-neon": "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)"
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
