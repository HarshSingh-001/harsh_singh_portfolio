/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        bg: "#050508",
        surface: "#0d0d14",
        border: "#1a1a2e",
        accent: "#6c63ff",
        cyan: "#00d9ff",
        emerald: "#00ffa3",
        text: {
          primary: "#f0f0ff",
          secondary: "#8888aa",
          muted: "#44445a",
        }
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(108,99,255,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(108,99,255,0.7), 0 0 80px rgba(108,99,255,0.3)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      }
    },
  },
  plugins: [],
}
