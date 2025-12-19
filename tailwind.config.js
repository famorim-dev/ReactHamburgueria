/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0F0F0F",
        cards: "#1A1A1A",
        primary: "#E11D48", //ações
        secondary: "#FACC15", // destaque
        text: "#FAFAFA",
        muted: "#A1A1AA",
        success: "#22C55E",
        error: "#EF4444",
      },
    },
  },
  plugins: [],
};
