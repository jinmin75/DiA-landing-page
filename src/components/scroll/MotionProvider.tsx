"use client";

import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion 전역 래퍼. domAnimation만 부분 로딩해 번들을 억제하고(strict로 강제),
 * reducedMotion="user"로 OS 모션 축소 설정 시 이동·확대 애니메이션을 자동 제거한다
 * (opacity 페이드는 유지 — 스펙 '페이드 전용 상향').
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
