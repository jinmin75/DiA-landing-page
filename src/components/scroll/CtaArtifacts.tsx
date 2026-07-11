"use client";

import { useEffect, useRef } from "react";
import { m } from "motion/react";
import { railArtifacts, railCopy } from "@/data/site";
import { useSafeRailActions } from "@/components/scroll/ArtifactRailContext";

/**
 * 장면 4 — CTA 회수 리스트. 뷰포트 진입 시 레일을 회수(resolve)하고
 * 미수집 칩을 일괄 수집(collectAll)해 리스트가 항상 완전하게 보이게 한다(스펙 §5).
 * 리스트는 실제 DOM 텍스트 — 스크린리더가 읽는 정보 원본이고, 애니메이션은 시각 레이어다.
 * (주의: ArtifactRailProvider 없이 호출되면 수집은 작동하지 않으나, 리스트는 항상 표시된다)
 */
export function CtaArtifacts() {
  const ref = useRef<HTMLDivElement>(null);
  const actions = useSafeRailActions();

  useEffect(() => {
    const el = ref.current;
    if (!el || !actions) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          actions.collectAll();
          actions.resolve();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [actions]);

  return (
    <div ref={ref} className="mt-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
        {railCopy.ctaListTitle}
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {railArtifacts.map((artifact, index) => (
          <m.li
            key={artifact.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: index * 0.12 }}
            data-reveal
            className="flex items-center gap-2 rounded-md bg-white/10 px-4 py-3 text-sm font-bold text-ivory"
          >
            <span className="size-2 shrink-0 rounded-full bg-teal" />
            {artifact.label}
          </m.li>
        ))}
      </ul>
    </div>
  );
}
