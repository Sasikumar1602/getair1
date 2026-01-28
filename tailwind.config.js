/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}", // ✅ fixed (pages, not page)
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
theme: {
    extend: {
      backgroundImage: {
        "getair-gradient":
          "linear-gradient(90deg, #4A3FC3 -22.91%, #002FED 5.57%, #FB8F26 46.46%, #F45E61 97.08%)",
      },
      boxShadow: {
        glow: "0 30px 80px rgba(99,102,241,0.25)",
      },
    },
  },
  plugins: [],
};
module.exports = {
  theme: {
    extend: {
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0px)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease both",
      },
    },
  },
  plugins: [],
};

