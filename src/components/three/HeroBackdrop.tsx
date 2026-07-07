"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Spline 런타임은 브라우저 전용 → SSR 비활성 + 동적 청크 분리로 초기 렌더 블로킹 방지
const SplineScene = dynamic(() => import("@/components/three/SplineScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Hero 카피 뒤에 깔리는 Spline 3D 배경 레이어 ("100 followers - focus" 씬).
 * navy→violet 그라데이션을 로딩 폴백/베이스로 깔고, 그 위에 Spline 씬을 얹는다.
 * 모션 축소 설정 시엔 무거운 Spline 대신 그라데이션 배경만 노출한다.
 * 배경은 pointer-events-none으로 스크롤/클릭을 방해하지 않는다.
 */
export function HeroBackdrop() {
  const reduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* navy→violet 베이스 그라데이션 (로딩 폴백 겸 씬 배경 보강) */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_8%,#2c2059_0%,#1b2444_45%,#141d33_100%)]" />

      {/* Spline 씬 */}
      {!reduced && (
        <div className="absolute inset-0">
          <SplineScene />
        </div>
      )}

      {/* 가독성 오버레이 — 좌측 카피 영역을 어둡게, 상·하단 페이드 */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#111826]/80 via-[#111826]/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111826] via-transparent to-[#111826]/20" />
    </div>
  );
}
