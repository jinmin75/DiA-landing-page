"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * 장면 3 — '남는 것' 선언 카드. 카드가 화면 중앙에 도달할 때까지의 진행률에 따라
 * 핵심 구절 뒤로 형광펜(scaleX)이 좌→우로 차오른다.
 * 모션 축소 설정 시 형광펜을 처음부터 가득 채워 정적으로 보여준다.
 */
export function QuoteHighlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scaleX = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  return (
    <div ref={ref} className="mt-10 rounded-lg border border-ink/10 bg-ink p-6 text-ivory sm:p-8">
      <p className="max-w-4xl text-2xl font-bold leading-snug">
        DiA의 목표는 좋은 강의가 아니라,{" "}
        <span className="relative inline">
          <m.span
            aria-hidden="true"
            style={reduced ? undefined : { scaleX }}
            className="absolute -inset-x-1 -inset-y-0.5 origin-left rounded bg-teal/40"
          />
          <span className="relative z-10">교육 뒤에도 계속 쓰이는 자료와 습관</span>
        </span>
        입니다.
      </p>
    </div>
  );
}
