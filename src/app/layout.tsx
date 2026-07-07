import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DiA AI Edu. Solution | AI 교육·컨설팅·업무자동화",
  description:
    "DiA AI Edu. Solution은 교육·사역·공공·비즈니스 현장에 맞는 AI 교육과 업무자동화를 돕습니다.",
  icons: {
    icon: "/images/dia-favicon.png",
  },
  openGraph: {
    title: "DiA AI Edu. Solution | AI 교육·컨설팅·업무자동화",
    description:
      "AI를 실제 업무 언어로 바꾸고, 교육 뒤에 바로 쓸 자료를 남깁니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}