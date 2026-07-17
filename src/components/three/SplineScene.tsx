"use client";

import { useCallback, useEffect, useRef } from "react";
import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";

/**
 * DiA Hero 배경용 Spline 씬 ("100 followers - focus").
 * Spline 공식 런타임(@splinetool/react-spline)은 three.js 위에서 동작하며,
 * scene.splinecode 파일을 그대로 렌더한다(iframe 아님).
 * 원본은 my.spline.design 호스팅이나 외부 origin CORS를 막으므로,
 * scene 파일을 public/spline/ 에 자체 호스팅해 same-origin으로 로드한다.
 */
const SCENE_URL = "/spline/scene.splinecode";

export default function SplineScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const isVisibleRef = useRef(true);

  const syncPlayback = useCallback(() => {
    const app = appRef.current;
    if (!app) return;

    const shouldPlay = isVisibleRef.current && document.visibilityState === "visible";
    if (shouldPlay && app.isStopped) app.play();
    if (!shouldPlay && !app.isStopped) app.stop();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "160px 0px" },
    );

    const handleVisibilityChange = () => syncPlayback();
    observer.observe(host);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      appRef.current?.stop();
      appRef.current = null;
    };
  }, [syncPlayback]);

  const handleLoad = useCallback((app: Application) => {
    appRef.current = app;
    // react-spline canvas가 로드 후 자동 focus되며 페이지가 아래로 튀는 현상 차단
    const canvas = (app as unknown as { canvas?: HTMLCanvasElement }).canvas;
    if (canvas) {
      canvas.tabIndex = -1;
      canvas.style.outline = "none";
    }
    syncPlayback();
  }, [syncPlayback]);

  return (
    <div ref={hostRef} className="size-full">
      <Spline
        scene={SCENE_URL}
        onLoad={handleLoad}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
