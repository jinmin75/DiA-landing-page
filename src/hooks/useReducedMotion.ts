"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// SSR에는 matchMedia가 없으므로 항상 false — 마운트 후 실제 값으로 동기화된다
function getServerSnapshot() {
  return false;
}

/**
 * prefers-reduced-motion 미디어쿼리를 구독해 사용자의 모션 축소 설정을 반환한다.
 * effect 내 setState 대신 useSyncExternalStore를 써서 외부 시스템(미디어쿼리)과
 * 렌더 사이클을 직접 동기화한다 — 캐스케이딩 렌더 없이 SSR 안전.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
