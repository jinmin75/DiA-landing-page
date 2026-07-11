"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { railArtifacts, type RailArtifactId } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type RailState = {
  collected: RailArtifactId[];
  /** 장면 2에서 점등 중인 단계와 공명하는 칩 (없으면 null) */
  pulsing: RailArtifactId | null;
  /** ContactCTA 회수 완료 — true면 레일/도크 퇴장 */
  resolved: boolean;
  /** 히어로 60% 통과 여부 — 레일 표시 신호 */
  visible: boolean;
};

type RailActions = {
  collect: (id: RailArtifactId) => void;
  setPulsing: (id: RailArtifactId | null) => void;
  resolve: () => void;
  collectAll: () => void;
  setVisible: (v: boolean) => void;
};

// 상태/액션 컨텍스트 분리 — 수집 트리거(액션만 소비)가 상태 변화에 재렌더되지 않게 한다
const RailStateContext = createContext<RailState | null>(null);
const RailActionsContext = createContext<RailActions | null>(null);

export function ArtifactRailProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [collected, setCollected] = useState<RailArtifactId[]>([]);
  const [pulsing, setPulsing] = useState<RailArtifactId | null>(null);
  const [resolved, setResolved] = useState(false);
  const [visible, setVisible] = useState(false);

  const collect = useCallback((id: RailArtifactId) => {
    setCollected((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const collectAll = useCallback(() => {
    setCollected(railArtifacts.map((artifact) => artifact.id));
  }, []);

  const resolve = useCallback(() => setResolved(true), []);

  // 모션 축소 설정: 수집 연출 없이 완성 상태를 정적으로 노출한다(스펙 '정적 표시' 상향).
  // effect+setState 대신 파생값으로 계산해 캐스케이딩 렌더를 피한다.
  const state = useMemo(
    () => ({
      collected: reduced ? railArtifacts.map((artifact) => artifact.id) : collected,
      pulsing,
      resolved,
      visible,
    }),
    [reduced, collected, pulsing, resolved, visible],
  );
  const actions = useMemo(
    () => ({ collect, setPulsing, resolve, collectAll, setVisible }),
    [collect, resolve, collectAll],
  );

  return (
    <RailStateContext.Provider value={state}>
      <RailActionsContext.Provider value={actions}>{children}</RailActionsContext.Provider>
    </RailStateContext.Provider>
  );
}

export function useRailState(): RailState {
  const context = useContext(RailStateContext);
  if (!context) throw new Error("useRailState는 ArtifactRailProvider 안에서만 쓸 수 있습니다.");
  return context;
}

export function useRailActions(): RailActions {
  const context = useContext(RailActionsContext);
  if (!context) throw new Error("useRailActions는 ArtifactRailProvider 안에서만 쓸 수 있습니다.");
  return context;
}

/**
 * 컨텍스트 외부에서 안전하게 호출 가능한 훅. 없으면 null 반환.
 */
export function useSafeRailActions(): RailActions | null {
  return useContext(RailActionsContext);
}
