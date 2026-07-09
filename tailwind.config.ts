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
        // 전체 단일 서체(Pretendard Variable) — 제목 위계는 굵기·자간으로 구분
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Pretendard Variable",
          "Pretendard",
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "system-ui",
          "sans-serif",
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
