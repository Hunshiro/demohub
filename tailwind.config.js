/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0056c6",
        secondary: "#6b38d4",
        tertiary: "#a23900",
        background: "#f7f9fb",
        surface: "#f7f9fb",
        "surface-container-low": "#f2f4f6",
        "surface-container": "#eceef0",
        "surface-container-high": "#e6e8ea",
        "surface-container-highest": "#e0e3e5",
        "surface-variant": "#e0e3e5",
        "on-surface": "#191c1e",
        "on-surface-variant": "#424655",
        outline: "#727787",
        "outline-variant": "#c2c6d8",
        "primary-container": "#006df8",
        "on-primary-container": "#fefcff"
      },
      fontFamily: {
        headline: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out infinite 1s",
        "float-slow": "float 12s ease-in-out infinite 2s",
        "gradient-shift": "gradient 15s ease infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" }
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        }
      },
      boxShadow: {
        hero: "0 20px 50px rgba(0, 86, 198, 0.3)",
        nav: "0 20px 40px rgba(0, 86, 198, 0.08)"
      }
    }
  },
  plugins: []
};
