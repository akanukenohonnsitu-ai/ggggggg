import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:     "#0c0c0b",
        "bg-2": "#111110",
        "bg-3": "#080807",
        gold:   "#c8bfa0",
        t1:     "#f0ede6",
        t2:     "#a09890",
        t3:     "#6b6860",
        t4:     "#4a4844",
        t5:     "#3a3834",
      },
      fontFamily: {
        serif: ["EB Garamond", "Georgia", "serif"],
        sans:  ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
