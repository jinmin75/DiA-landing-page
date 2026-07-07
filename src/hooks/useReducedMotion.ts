"use client";

import { useEffect, useState } from "react";

/**
 * prefers-reduced-motion 미디어쿼리를 구독해 사용자의 모션 축소 설정을 반환한다.
 * SSR 안전: 초기값 false로 시작하고 마운트 후 실제 값으로 동기화한다.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return reduced;
}
