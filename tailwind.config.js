/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",      // blue-600
        secondary: "#0f172a",    // slate-900
        brand: {
          50:  "#eef6ff",
          100: "#e6f0ff",
          200: "#cfe3ff",
          300: "#a8caff",
          400: "#7aa8ff",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8"
        }
      },
      boxShadow: {
        glass: "0 8px 26px rgba(0,0,0,.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0) scale(1)" },
          "50%":     { transform: "translateY(-10px) scale(1.02)" }
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        },
        slideIn: {
          "0%": { opacity: 0, transform: "translateX(-14px)" },
          "100%": { opacity: 1, transform: "translateX(0)" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        fadeUp: "fadeUp .7s ease forwards",
        slideIn: "slideIn .6s ease forwards"
      }
    },
    container: { center: true, padding: "1rem" }
  },
  plugins: [],
};
