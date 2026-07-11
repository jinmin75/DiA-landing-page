"use client";

import { AnimatePresence, m } from "motion/react";
import { railArtifacts, railCopy } from "@/data/site";
import { useRailState } from "@/components/scroll/ArtifactRailContext";

/**
 * 데스크톱 좌측 고정 '남는 것' 레일. 히어로 60% 통과(visible) 후 나타나
 * 칩이 수집될 때마다 채워지고, ContactCTA 회수(resolved) 시 퇴장한다.
 * 장식 요소이므로 aria-hidden — 정보는 본문과 CTA 리스트에 실재한다.
 * 좁은 데스크톱·낮은 화면에서는 globals.css 미디어쿼리가 라벨을 접어 점 모드가 된다.
 */
export function ArtifactRail() {
  const { collected, pulsing, resolved, visible } = useRailState();

  return (
    <AnimatePresence>
      {visible && !resolved && (
        <m.aside
          aria-hidden="true"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.4 }}
          className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
        >
          <p className="rail-label mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
            {railCopy.label}
          </p>
          <ul className="grid gap-2">
            {railArtifacts.map((artifact) => {
              const isCollected = collected.includes(artifact.id);
              const isPulsing = pulsing === artifact.id;
              return (
                <li key={artifact.id}>
                  <m.div
                    animate={
                      isPulsing
                        ? { scale: [1, 1.08, 1] }
                        : { scale: 1 }
                    }
                    transition={
                      isPulsing
                        ? { duration: 0.9, repeat: Infinity }
                        : { duration: 0.3 }
                    }
                    className={`rail-chip flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold backdrop-blur-sm transition-colors duration-500 ${
                      isCollected
                        ? "border-teal/50 bg-teal/15 text-navy"
                        : "border-ink/10 bg-white/60 text-ink/30"
                    }`}
                  >
                    <span className={`size-2 shrink-0 rounded-full ${isCollected ? "bg-teal" : "bg-ink/15"}`} />
                    <span className="rail-chip-label whitespace-nowrap">{artifact.label}</span>
                  </m.div>
                </li>
              );
            })}
          </ul>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
