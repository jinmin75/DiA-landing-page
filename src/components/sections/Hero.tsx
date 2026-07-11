"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { heroCopy, interviewForm } from "@/data/site";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";

/**
 * 장면 1 — 히어로 스크럽 전환. 히어로를 지나는 스크롤 진행률(0~1)에 따라
 * 3D 씬이 물러나고(scale·어둠 오버레이) 카피가 밀려 나간다. 역스크롤 시 역재생.
 * 모션 축소 설정 시 스크럽 바인딩 자체를 걸지 않는다(정적 히어로).
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const { setVisible } = useRailActions();

  // 히어로 60% 통과 시 레일 등장(스펙 §4) — 되돌리면 다시 숨김. 모션 축소 시에도 동작(정적 레일 표시 신호)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setVisible(v >= 0.6);
  });

  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const dimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.5]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate overflow-hidden bg-[#141d33] text-ivory"
    >
      <HeroBackdrop scale={reduced ? undefined : sceneScale} />

      {/* 스크롤 시 멀어지는 인상을 주는 어둠 오버레이 */}
      {!reduced && (
        <m.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-[5] bg-[#0c1322]"
        />
      )}

      <m.div
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        className="pointer-events-none relative z-10 mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="pointer-events-auto max-w-3xl">
          <p className="inline-block rounded-full border border-ivory/20 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/80 backdrop-blur-sm sm:text-xs">
            {heroCopy.announcement}
          </p>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-[#F5A000]">
            {heroCopy.eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-ivory drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl">
            {heroCopy.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/75 sm:text-xl">
            {heroCopy.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={interviewForm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#F5A000] px-6 py-3 text-sm font-bold text-ink transition hover:bg-[#ffb42a]"
            >
              {heroCopy.primaryCta}
            </a>
            <a
              href="#sessions"
              className="inline-flex items-center justify-center rounded-full border border-ivory/25 bg-white/5 px-6 py-3 text-sm font-bold text-ivory backdrop-blur-sm transition hover:border-ivory/60 hover:bg-white/10"
            >
              {heroCopy.secondaryCta}
            </a>
          </div>
        </div>
      </m.div>
    </section>
  );
}
