"use client";

import { useCallback } from "react";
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
  const handleLoad = useCallback((app: Application) => {
    // react-spline canvas가 로드 후 자동 focus되며 페이지가 아래로 튀는 현상 차단
    const canvas = (app as unknown as { canvas?: HTMLCanvasElement }).canvas;
    if (canvas) {
      canvas.tabIndex = -1;
      canvas.style.outline = "none";
    }
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }, []);

  return (
    <Spline
      scene={SCENE_URL}
      onLoad={handleLoad}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
