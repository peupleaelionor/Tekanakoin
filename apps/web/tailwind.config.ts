import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8FA",
        ink: "#111827",
        line: "#E5E7EB",
        price: "#FF5C00",
        highlight: "#FFC107",
        primary: {
          50: "#E8F1FA",
          100: "#C5D9F0",
          200: "#8FB4E0",
          300: "#5A8FCE",
          400: "#2E6FB5",
          500: "#145A9C",
          600: "#0A4D8C",
          700: "#083E70",
          800: "#062E54",
          900: "#041E38",
          950: "#021426",
        },
        accent: {
          50: "#FFF4EC",
          100: "#FFE4D1",
          200: "#FFC7A3",
          300: "#FFA36B",
          400: "#FF7A33",
          500: "#FF5C00",
          600: "#E04F00",
          700: "#B43E00",
          800: "#8A3000",
          900: "#5C2000",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
