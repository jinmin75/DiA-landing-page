"use client";

import { m } from "motion/react";
import { railArtifacts } from "@/data/site";
import { useRailState } from "@/components/scroll/ArtifactRailContext";

/**
 * 모바일 수집 도크 — StickyCTA 바 안에서 칩이 아이콘 점으로 쌓인다.
 * 스크롤을 내릴수록 CTA 버튼 곁에 산출물이 모여 전환 장치를 겸한다(스펙 §6).
 * 장식 요소이므로 aria-hidden.
 */
export function MobileChipDock() {
  const { collected, resolved } = useRailState();
  if (resolved) return null;

  return (
    <div aria-hidden="true" className="flex items-center gap-1.5">
      {railArtifacts.map((artifact) => {
        const isCollected = collected.includes(artifact.id);
        return (
          <m.span
            key={artifact.id}
            initial={false}
            animate={
              isCollected
                ? { scale: [0.6, 1.25, 1], opacity: 1 }
                : { scale: 1, opacity: 0.35 }
            }
            transition={{ duration: 0.45 }}
            className={`size-2.5 rounded-full ${isCollected ? "bg-teal" : "bg-mist/30"}`}
          />
        );
      })}
    </div>
  );
}
