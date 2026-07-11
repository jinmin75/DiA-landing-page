"use client";

import { useRef, useState } from "react";
import { m, useScroll, useMotionValueEvent } from "motion/react";
import { processSteps, railArtifacts, sectionCopy } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";

/** 단계 점등 임계값 — 진행률 4등분 구간의 시작점 (Task 5의 칩 공명과 공유하는 계약) */
const STEP_THRESHOLDS = [0.05, 0.3, 0.55, 0.8];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type ProcessStep = (typeof processSteps)[number];

/**
 * 장면 2 — 진행 과정 스크롤리텔링. 래퍼(데스크톱 300vh·모바일 200dvh)를 CSS sticky로
 * 고정하고, 스크롤 진행률 4등분 구간마다 단계 카드가 차례로 점등된다(이전 단계 유지).
 * 스크롤 납치 없음 — 고정은 sticky, 진행은 브라우저 기본 스크롤.
 * 모션 축소 설정 시 고정 없이 4카드가 모두 점등된 정적 섹션을 렌더한다.
 */
export function Process() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [litCount, setLitCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const { setPulsing } = useRailActions();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const count = STEP_THRESHOLDS.filter((t) => v >= t).length;
    setLitCount(count);
    // 장면 내부(0<v<0.98)에서는 마지막 점등 단계의 칩이 공명하고, 장면을 벗어나면 멈춘다
    if (reduced || count === 0 || v >= 0.98) {
      setPulsing(null);
    } else {
      setPulsing(railArtifacts[count - 1].id);
    }
  });

  if (reduced) {
    return (
      <section id="process" className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-7xl">
          <ProcessHeader />
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step) => (
              <ProcessCard key={step.step} step={step} lit />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={wrapperRef} id="process" data-scrollytelling className="relative min-h-[200dvh] lg:min-h-[300vh]">
      <section className="sticky top-0 flex min-h-screen items-center bg-ivory px-5 py-16 text-ink sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <ProcessHeader />
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.step} step={step} lit={index < litCount} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProcessHeader() {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
        {sectionCopy.process.eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-inherit sm:text-5xl">
        {sectionCopy.process.title}
      </h2>
      <p className="mt-5 text-lg leading-8 opacity-75">{sectionCopy.process.description}</p>
    </div>
  );
}

function ProcessCard({ step, lit }: { step: ProcessStep; lit: boolean }) {
  return (
    <m.article
      // initial={false}: SSR에는 animate 목표값이 직렬화된다(미점등 0.3) — JS 미실행 복원은 data-reveal + noscript CSS가 담당
      initial={false}
      data-reveal
      animate={{ opacity: lit ? 1 : 0.3, y: lit ? 0 : 12 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="rounded-lg border border-ink/10 bg-white p-6"
    >
      <p className="font-display text-4xl font-bold text-teal">{step.step}</p>
      <h3 className="mt-5 text-xl font-bold text-navy">{step.title}</h3>
      <p className="mt-4 leading-7 text-ink/65">{step.description}</p>
    </m.article>
  );
}
