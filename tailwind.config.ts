import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#201F24",
        graphite: "#34333A",
        mist: "#F1F1F1",
        ivory: "#F8F4EC",
        navy: "#162235",
        teal: "#3F8A84",
        violet: "#8066FF",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Georgia",
          "Times New Roman",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(22, 34, 53, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
