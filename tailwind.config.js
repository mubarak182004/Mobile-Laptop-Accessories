/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "matte-black": "#0B0B0B",
        "premium-gold": "#E4B941",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #E4B941" },
          "50%": { boxShadow: "0 0 15px #E4B941" },
          "100%": { boxShadow: "0 0 5px #E4B941" },
        },
      },
    },
  },
  plugins: [],
};
