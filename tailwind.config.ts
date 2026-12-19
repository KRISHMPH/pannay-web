import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#090b10",
        card: "#121620",
        border: "#1f2633",
        accent: "#00e5ff",
        accentDark: "#00b8d4",
      },
    },
  },
  plugins: [],
};
export default config;
