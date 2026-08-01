import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/scroll/MotionProvider";

export const metadata: Metadata = {
  title: "DiA AI Edu. Solution | AI 교육·컨설팅·업무자동화",
  description:
    "DiA AI Edu. Solution은 교육·사역·공공·비즈니스 현장에 맞는 AI 교육과 업무자동화를 돕습니다.",
  icons: {
    icon: "/images/dia-favicon.png",
  },
  verification: {
    other: { "naver-site-verification": "2100419cd9630a8eb8523bae8b45ef56d116162e" },
  },
  openGraph: {
    title: "DiA AI Edu. Solution | AI 교육·컨설팅·업무자동화",
    description:
      "AI를 실제 업무 파트너로!, 교육 뒤에 바로 쓸 워크플로우로!.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        {/* Pretendard Variable — 한글·영문 통일 서체 (dynamic subset: 쓰는 글자 범위만 다운로드) */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          precedence="default"
        />
        {/* JS 미실행 환경 안전장치 — 리빌 대상이 숨김 상태로 남지 않게 강제 표시 */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}[data-scrollytelling]{height:auto !important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}