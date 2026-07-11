"use client";

import { useEffect, useRef } from "react";
import type { RailArtifactId } from "@/data/site";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";

/**
 * 섹션 마지막 자식으로 배치하는 수집 마커.
 * rootMargin으로 관찰 영역을 뷰포트 상반부로 좁혔으므로, 마커(섹션 하단)가
 * 그 영역에 들어오는 순간 = "섹션 하단이 뷰포트 중앙선 위로 올라온 시점"(스펙 §4)이다.
 * 1회 발화 후 관찰을 해제한다(역스크롤에도 수집 유지).
 */
export function CollectTrigger({ id }: { id: RailArtifactId }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { collect } = useRailActions();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          collect(id);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [collect, id]);

  return <span ref={ref} aria-hidden="true" className="block h-px" />;
}
