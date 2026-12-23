/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./public/js/**/*.js",
    "./server/**/*.js",
    "./views/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1B3B2B",
          50: "#F1F5F2",
          100: "#DFE9E2",
          200: "#C0D4C7",
          300: "#93B49F",
          400: "#638D73",
          500: "#426E54",
          600: "#2F5640",
          700: "#244633",
          800: "#1B3B2B",
          900: "#12281D",
          950: "#0B1912"
        },
        ivory: {
          DEFAULT: "#FAF6EE",
          pure: "#FFFDF9",
          light: "#FDFBF6",
          cream: "#F4EDE0",
          linen: "#EBE2D0",
          sand: "#DDD1B8"
        },
        gold: {
          DEFAULT: "#C4A46B",
          light: "#E4D3AE",
          soft: "#D7BF90",
          deep: "#9E7F47",
          dark: "#7A6032"
        },
        charcoal: "#1A241E",
        moss: "#5A665E"
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "Cambria", "serif"],
        sans: ["'DM Sans'", "system-ui", "-apple-system", "sans-serif"],
        devanagari: ["'Noto Serif Devanagari'", "'Cormorant Garamond'", "serif"]
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(27, 59, 43, 0.08)",
        elevated: "0 20px 60px -18px rgba(27, 59, 43, 0.16)",
        gold: "0 8px 30px -10px rgba(196, 164, 107, 0.35)"
      },
      borderRadius: {
        botanical: "1.25rem"
      },
      letterSpacing: {
        editorial: "0.22em",
        luxe: "0.32em"
      }
    }
  },
  plugins: []
};
