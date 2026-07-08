import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages 정적 호스팅용 — 순수 정적 HTML/JS로 export
  output: "export",
  images: {
    // 정적 export는 Next 이미지 최적화 서버가 없으므로 원본 서빙
    unoptimized: true,
  },
};

export default nextConfig;
