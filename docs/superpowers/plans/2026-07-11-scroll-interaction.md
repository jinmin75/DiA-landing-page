# 스크롤 인터랙션 "스크롤할수록, 남습니다" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** DiA 랜딩페이지에 진입 리빌 + 4개 스크롤 장면(히어로 전환, 4단계 스크롤리텔링, 형광펜 하이라이트, CTA 회수)과 '남는 것' 레일/모바일 도크를 구현한다.

**Architecture:** Motion 라이브러리(LazyMotion + domAnimation 부분 로딩)를 도입하고, 새 코드는 `src/components/scroll/`에 모은다. 칩 수집 상태는 React 컨텍스트(상태/액션 분리)로 공유하고, 고정 연출은 CSS sticky + `useScroll` 진행률로 구동한다. 섹션들은 서버 컴포넌트로 유지하고 클라이언트 래퍼(Reveal 등)만 삽입한다.

**Tech Stack:** Next.js 16.2.9(정적 export), React 19.2.7, TypeScript 6, Tailwind 3.4, motion(^12), 기존 @splinetool/react-spline.

**Spec:** `docs/superpowers/specs/2026-07-11-scroll-interaction-design.md` (승인됨)

## Global Constraints

- 작업 디렉토리: `C:\dev\dia-g-work` (모든 경로는 이 루트 기준. H: 경로 사용 금지)
- 정적 export 유지: 모든 커밋 전 `npm run build`가 exit 0으로 `out/`을 생성해야 한다
- 애니메이션 속성은 `transform`·`opacity`·`clip-path`만 (width/height/top/margin 금지)
- Motion은 `motion/react`에서 `m` 컴포넌트만 사용 (`motion.div` 전체 import 금지, LazyMotion `strict` 유지), feature는 `domAnimation`만 (`domMax` 금지 — 예산 초과)
- 직접 `window.addEventListener("scroll", …)` 금지 — `useScroll`/`IntersectionObserver`만
- 스크롤 납치 금지 — 고정은 CSS `position: sticky`만 사용
- 카피 문자열은 전부 `src/data/site.ts` 상수로 (컴포넌트 내 하드코딩 금지)
- 첫 화면 요소(Hero, ProofStrip)에는 진입 리빌을 걸지 않는다
- 주석은 기존 코드베이스처럼 한국어로, "무엇" 아닌 "왜"만
- 테스트 인프라 부재(러너 없음): 검증은 스펙 §9대로 `npm run typecheck` + `npm run build` + dev 서버(포트 3007) 시각 확인으로 한다
- push는 하지 않는다 — 커밋까지만 (배포 동기화는 사용자 결정 사항)

---

### Task 1: Motion 인프라 — 설치, MotionProvider, noscript 안전장치

**Files:**
- Modify: `package.json` (motion 의존성 — npm install로 자동)
- Create: `src/components/scroll/MotionProvider.tsx`
- Modify: `src/app/layout.tsx` (noscript 안전장치)
- Modify: `src/app/page.tsx` (MotionProvider 배선)

**Interfaces:**
- Consumes: 없음 (최초 태스크)
- Produces: `MotionProvider({ children: ReactNode })` — 이후 모든 m 컴포넌트가 이 안에서만 동작(strict). noscript 규약: 리빌 요소는 `data-reveal`, 스크롤리텔링 래퍼는 `data-scrollytelling` 속성을 달아야 한다.

- [ ] **Step 1: motion 설치**

Run: `cd C:\dev\dia-g-work; npm install motion --no-audit --no-fund`
Expected: `added N packages`, package.json dependencies에 `"motion": "^12.x"` 추가됨

- [ ] **Step 2: MotionProvider 작성**

Create `src/components/scroll/MotionProvider.tsx`:

```tsx
"use client";

import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion 전역 래퍼. domAnimation만 부분 로딩해 번들을 억제하고(strict로 강제),
 * reducedMotion="user"로 OS 모션 축소 설정 시 이동·확대 애니메이션을 자동 제거한다
 * (opacity 페이드는 유지 — 스펙 '페이드 전용 상향').
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
```

- [ ] **Step 3: layout.tsx에 noscript 안전장치 추가**

`src/app/layout.tsx`의 `<body>` 안, Pretendard link 아래에 추가:

```tsx
        {/* JS 미실행 환경 안전장치 — 리빌 대상이 숨김 상태로 남지 않게 강제 표시 */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}[data-scrollytelling]{height:auto !important}`}</style>
        </noscript>
```

- [ ] **Step 4: page.tsx 배선**

`src/app/page.tsx`에서 import 추가 후 전체를 MotionProvider로 감싼다:

```tsx
import { MotionProvider } from "@/components/scroll/MotionProvider";
```

```tsx
export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main>
        {/* …기존 섹션 나열 그대로… */}
      </main>
      <Footer />
      <StickyCTA />
    </MotionProvider>
  );
}
```

- [ ] **Step 5: 검증**

Run: `npm run typecheck` → Expected: 출력 없음, exit 0
Run: `npm run build` → Expected: `out/` 생성, exit 0

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/components/scroll/MotionProvider.tsx src/app/layout.tsx src/app/page.tsx
git commit -m "feat: Motion 인프라 — LazyMotion 부분 로딩·모션 축소 전역 설정·noscript 안전장치"
```

---

### Task 2: Reveal 컴포넌트 + 전 섹션 진입 리빌

**Files:**
- Create: `src/components/scroll/Reveal.tsx`
- Modify: `src/components/ui/Section.tsx` (헤더 리빌 — 전 Section 사용처에 일괄 적용)
- Modify: `src/components/sections/Problem.tsx`
- Modify: `src/components/sections/OperatingModel.tsx`
- Modify: `src/components/sections/SessionTracks.tsx`
- Modify: `src/components/sections/SystemDepth.tsx`
- Modify: `src/components/sections/Services.tsx`
- Modify: `src/components/sections/AfterWorkshop.tsx`
- Modify: `src/components/sections/PortfolioEvidence.tsx`
- Modify: `src/components/sections/Audience.tsx`
- Modify: `src/components/sections/Philosophy.tsx`
- Modify: `src/components/sections/FounderTeam.tsx`
- Modify: `src/components/sections/ContactCTA.tsx`

**Interfaces:**
- Consumes: Task 1의 MotionProvider(트리 상위), `data-reveal` 규약
- Produces: `Reveal({ children, delay?, className?, stagger? })` 및 `RevealItem({ children, className? })`. stagger 지정 시 자식들은 RevealItem이어야 순차 등장한다(variants는 React 트리를 통해 중간의 일반 div를 투과해 전파된다).

- [ ] **Step 1: Reveal.tsx 작성**

```tsx
"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
};

type RevealProps = {
  children: ReactNode;
  /** 등장 지연(초) */
  delay?: number;
  className?: string;
  /** 자식 순차 등장 간격(초). 지정 시 자식들은 RevealItem이어야 한다. */
  stagger?: number;
};

/** 뷰포트 진입 시 1회 페이드·상승하는 범용 래퍼 (첫 화면 요소에는 쓰지 않는다). */
export function Reveal({ children, delay = 0, className, stagger }: RevealProps) {
  if (stagger !== undefined) {
    return (
      <m.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
        data-reveal
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: EASE_OUT, delay }}
      data-reveal
    >
      {children}
    </m.div>
  );
}

/** Reveal(stagger) 내부에서 순차 등장하는 단위 항목. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} variants={itemVariants} data-reveal>
      {children}
    </m.div>
  );
}
```

- [ ] **Step 2: Section.tsx 헤더 리빌**

`src/components/ui/Section.tsx`에 import를 추가하고 헤더 블록을 Reveal로 교체:

```tsx
import { Reveal } from "@/components/scroll/Reveal";
```

기존:

```tsx
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-3xl">
```

변경(닫는 태그도 `</div>` → `</Reveal>`):

```tsx
        {(eyebrow || title || description) && (
          <Reveal className="mb-12 max-w-3xl">
```

- [ ] **Step 3: 각 섹션 카드 그리드 래핑**

모든 파일에 `import { Reveal, RevealItem } from "@/components/scroll/Reveal";` 추가 후 아래 규칙 적용. 패턴은 동일하다: **그리드 바깥에 `<Reveal stagger={0.06}>`, 그리드는 그대로, 각 카드(map 결과)를 `<RevealItem key={…}>`로 감싼다.** key는 기존 카드의 key를 RevealItem으로 올린다.

`Problem.tsx` — 결과 형태:

```tsx
      <Reveal stagger={0.06}>
        <div className="grid gap-4 md:grid-cols-3">
          {problems.map((problem) => (
            <RevealItem key={problem.title}>
              <article className="rounded-lg border border-ink/10 bg-white p-6">
                <h3 className="text-xl font-bold text-navy">{problem.title}</h3>
                <p className="mt-4 leading-7 text-ink/65">{problem.description}</p>
              </article>
            </RevealItem>
          ))}
        </div>
      </Reveal>
```

`OperatingModel.tsx` — 세 블록 각각: 좌측 헤더 div(`<div>` ~ `제공 내용 보기` a까지)를 `<Reveal>`로 감싸고, 우측 features 그리드와 하단 stats 그리드는 Problem과 동일 패턴(`Reveal stagger={0.06}` + 카드별 `RevealItem key={feature.title}` / `RevealItem key={stat.label}`).

`SessionTracks.tsx` — 상단 칩 링크 행(`<div className="mb-8 flex …">`)을 `<Reveal>`로 감싸고, 카드 그리드는 동일 패턴(`RevealItem key={track.slug}`가 `<article>`을 감싼다).

`SystemDepth.tsx` — 상단 헤더 div(`<div className="max-w-3xl">`)를 `<Reveal>`로, capabilities 그리드는 동일 패턴(`RevealItem key={capability.title}`). 하단 인용 카드(`mt-10 rounded-lg …`)는 이번 태스크에서 `<Reveal>`(stagger 없음)로만 감싼다 — Task 6에서 QuoteHighlight로 교체 예정.

`Services.tsx` — 그리드 동일 패턴(`RevealItem key={service.title}`).

`AfterWorkshop.tsx` — 좌측 헤더 div를 `<Reveal>`로, 우측 items 그리드 동일 패턴(`RevealItem key={item.title}`), 하단 2카드 그리드(`mt-14 grid …`)는 `<Reveal stagger={0.1}>` + 각 카드 `RevealItem`(key는 `"tools"`, `"safety"` 문자열 부여).

`PortfolioEvidence.tsx` — 좌측 aside를 `<Reveal>`로, 우측 signals 그리드 동일 패턴(`RevealItem key={item.title}`).

`Audience.tsx` — 그리드 동일 패턴(`RevealItem key={audience}`).

`Philosophy.tsx` — 좌측 navy 카드를 `<Reveal>`로, 우측 principles 그리드 동일 패턴(`RevealItem key={principle}`).

`FounderTeam.tsx` — 좌측 DiA 카드를 `<Reveal>`로, 우측 points 그리드 동일 패턴(`RevealItem key={point}`).

`ContactCTA.tsx` — 최상위 카드 컨테이너(`<div className="mx-auto max-w-6xl overflow-hidden …">`) 바깥을 `<Reveal>`로 감싼다(내부는 변경 없음).

- [ ] **Step 4: 검증**

Run: `npm run typecheck` → exit 0. Run: `npm run build` → exit 0.
dev 서버(`npm run dev -- -p 3007`)에서 확인: 스크롤 시 각 섹션 헤더가 페이드·상승으로 1회 등장, 카드가 60ms 간격 순차 등장, Hero·ProofStrip은 즉시 표시(리빌 없음), 뒤로 스크롤해도 재등장 없음.

- [ ] **Step 5: Commit**

```bash
git add src/components/scroll/Reveal.tsx src/components/ui/Section.tsx src/components/sections/
git commit -m "feat: 전 섹션 진입 리빌 — Reveal/RevealItem, 헤더는 Section 공용 적용"
```

---

### Task 3: 장면 1 — 히어로 스크롤 전환

**Files:**
- Modify: `src/components/sections/Hero.tsx` (클라이언트 전환 + 스크럽)
- Modify: `src/components/three/HeroBackdrop.tsx` (scale MotionValue prop)

**Interfaces:**
- Consumes: MotionProvider(m 컴포넌트), `useReducedMotion`(기존 훅)
- Produces: `HeroBackdrop({ scale?: MotionValue<number> })` — scale 미전달 시 현행과 동일. Hero의 `scrollYProgress`는 Task 5에서 레일 가시성 신호로 확장된다.

- [ ] **Step 1: HeroBackdrop에 scale prop 추가**

`src/components/three/HeroBackdrop.tsx` 전체를 다음으로 교체:

```tsx
"use client";

import dynamic from "next/dynamic";
import { m, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Spline 런타임은 브라우저 전용 → SSR 비활성 + 동적 청크 분리로 초기 렌더 블로킹 방지
const SplineScene = dynamic(() => import("@/components/three/SplineScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Hero 카피 뒤에 깔리는 Spline 3D 배경 레이어 ("100 followers - focus" 씬).
 * navy→violet 그라데이션을 로딩 폴백/베이스로 깔고, 그 위에 Spline 씬을 얹는다.
 * 모션 축소 설정 시엔 무거운 Spline 대신 그라데이션 배경만 노출한다.
 * 캐릭터 시선이 마우스를 따라오도록 canvas는 포인터 이벤트를 받고,
 * 그라데이션·오버레이 레이어만 pointer-events-none으로 이벤트를 통과시킨다.
 * scale: 히어로 스크럽 시 씬이 미세하게 물러나는 인상을 주는 스크롤 연동 값.
 */
export function HeroBackdrop({ scale }: { scale?: MotionValue<number> }) {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* navy→violet 베이스 그라데이션 (로딩 폴백 겸 씬 배경 보강) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_8%,#2c2059_0%,#1b2444_45%,#141d33_100%)]" />

      {/* Spline 씬 — 마우스 이벤트 수신(시선 추적) */}
      {!reduced && (
        <m.div className="absolute inset-0" style={scale ? { scale } : undefined}>
          <SplineScene />
        </m.div>
      )}

      {/* 가독성 오버레이 — 이벤트는 통과시켜 canvas의 마우스 추적을 막지 않는다 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111826]/80 via-[#111826]/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111826] via-transparent to-[#111826]/20" />
    </div>
  );
}
```

- [ ] **Step 2: Hero.tsx 스크럽 전환**

`src/components/sections/Hero.tsx` 전체를 다음으로 교체(카피 블록 내부 JSX는 기존 그대로 유지):

```tsx
"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { heroCopy, interviewForm } from "@/data/site";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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
```

- [ ] **Step 3: 검증**

Run: `npm run typecheck` → exit 0. Run: `npm run build` → exit 0.
dev 서버 확인: 스크롤 내리면 3D가 미세 확대되며 어두워지고 카피가 위로 밀리며 사라짐, 되돌리면 역재생, 마우스 시선 추적은 히어로 안에서 계속 동작(포인터 이벤트 경로 불변), CTA 두 버튼 클릭 가능.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Hero.tsx src/components/three/HeroBackdrop.tsx
git commit -m "feat: 히어로 스크롤 전환 — 3D 물러남·카피 퇴장 스크럽 (모션 축소 시 정적)"
```

---

### Task 4: 장면 2 — 진행 과정 4단계 스크롤리텔링

**Files:**
- Modify: `src/components/sections/Process.tsx` (전체 재작성)

**Interfaces:**
- Consumes: MotionProvider, `useReducedMotion`, `processSteps`·`sectionCopy`(site.ts 기존)
- Produces: `litCount`(0~4) 상태 변화 지점 — Task 5가 이 파일의 `useMotionValueEvent` 콜백에 칩 공명을 덧붙인다. 임계값 배열 `[0.05, 0.3, 0.55, 0.8]`은 Task 5와 공유되는 계약이다.

- [ ] **Step 1: Process.tsx 재작성**

전체를 다음으로 교체:

```tsx
"use client";

import { useRef, useState } from "react";
import { m, useScroll, useMotionValueEvent } from "motion/react";
import { processSteps, sectionCopy } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** 단계 점등 임계값 — 진행률 4등분 구간의 시작점 (Task 5의 칩 공명과 공유하는 계약) */
const STEP_THRESHOLDS = [0.05, 0.3, 0.55, 0.8];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type ProcessStep = (typeof processSteps)[number];

/**
 * 장면 2 — 진행 과정 스크롤리텔링. 래퍼(데스크톱 300vh·모바일 200dvh)를 CSS sticky로
 * 고정하고, 스크롤 진행률 4등분 구간마다 단계 카드가 차례로 점등된다(이전 단계 유지).
 * 스크롤 납치 없음 — 고정은 sticky, 진행은 브라우저 기본 스크롤.
 * 모션 축소 설정 시 고정 없이 4카드가 모두 점등된 정적 섹션을 렌더한다.
 */
export function Process() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [litCount, setLitCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setLitCount(STEP_THRESHOLDS.filter((t) => v >= t).length);
  });

  if (reduced) {
    return (
      <section id="process" className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-7xl">
          <ProcessHeader />
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step) => (
              <ProcessCard key={step.step} step={step} lit />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={wrapperRef} id="process" data-scrollytelling className="relative h-[200dvh] lg:h-[300vh]">
      <section className="sticky top-0 flex min-h-screen items-center bg-ivory px-5 py-16 text-ink sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <ProcessHeader />
          <div className="grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.step} step={step} lit={index < litCount} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProcessHeader() {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
        {sectionCopy.process.eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-inherit sm:text-5xl">
        {sectionCopy.process.title}
      </h2>
      <p className="mt-5 text-lg leading-8 opacity-75">{sectionCopy.process.description}</p>
    </div>
  );
}

function ProcessCard({ step, lit }: { step: ProcessStep; lit: boolean }) {
  return (
    <m.article
      // initial={false}: SSR HTML을 완전 표시 상태로 내보내 JS 미실행 환경에서도 내용이 보이게 한다
      initial={false}
      animate={{ opacity: lit ? 1 : 0.3, y: lit ? 0 : 12 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="rounded-lg border border-ink/10 bg-white p-6"
    >
      <p className="font-display text-4xl font-bold text-teal">{step.step}</p>
      <h3 className="mt-5 text-xl font-bold text-navy">{step.title}</h3>
      <p className="mt-4 leading-7 text-ink/65">{step.description}</p>
    </m.article>
  );
}
```

참고: 기존 Process는 `Section` 컴포넌트를 썼지만 sticky 구조가 필요해 독립 마크업으로 바꾼다(헤더 마크업은 Section과 동일 스타일 유지). `sectionCopy.process`는 site.ts에 이미 존재한다.

- [ ] **Step 2: 검증**

Run: `npm run typecheck` → exit 0. Run: `npm run build` → exit 0.
dev 서버 확인: #process 도달 시 화면 고정, 스크롤에 따라 01→04 좌→우 점등(모바일 상→하), 이전 단계 유지, 4단계 후 고정 해제되어 다음 섹션 진행, 스크롤바 길이 정상, 헤더 앵커로 #process 이동 시 장면 시작점 도달. OS 모션 축소 켜면 고정 없는 정적 4카드.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Process.tsx
git commit -m "feat: 진행 과정 스크롤리텔링 — sticky 고정·진행률 4등분 점등"
```

---

### Task 5: '남는 것' 레일 — 컨텍스트·수집 트리거·데스크톱 레일·모바일 도크

**Files:**
- Modify: `src/data/site.ts` (railArtifacts·railCopy 상수 추가)
- Create: `src/components/scroll/ArtifactRailContext.tsx`
- Create: `src/components/scroll/CollectTrigger.tsx`
- Create: `src/components/scroll/ArtifactRail.tsx`
- Create: `src/components/scroll/MobileChipDock.tsx`
- Modify: `src/app/globals.css` (레일 아이콘 모드 CSS)
- Modify: `src/app/page.tsx` (Provider·Rail 배선)
- Modify: `src/components/layout/StickyCTA.tsx` (도크 결합)
- Modify: `src/components/sections/Hero.tsx` (레일 가시성 신호)
- Modify: `src/components/sections/Process.tsx` (칩 공명)
- Modify: `src/components/sections/OperatingModel.tsx`, `SessionTracks.tsx`, `SystemDepth.tsx`, `AfterWorkshop.tsx` (CollectTrigger 배치)

**Interfaces:**
- Consumes: Task 1~4 전부. Process의 `STEP_THRESHOLDS`·`litCount` 콜백.
- Produces:
  - site.ts: `railArtifacts: readonly {id, label}[]`(순서 = Process 단계 01~04 순서), `RailArtifactId`, `railCopy = { label, ctaListTitle }`
  - Context: `useRailState(): { collected: RailArtifactId[]; pulsing: RailArtifactId | null; resolved: boolean; visible: boolean }`, `useRailActions(): { collect(id); setPulsing(id|null); resolve(); collectAll(); setVisible(v: boolean) }`
  - `CollectTrigger({ id: RailArtifactId })` — 섹션 마지막 자식으로 배치
  - Task 6은 `collectAll`·`resolve`·`railCopy.ctaListTitle`을 사용한다

- [ ] **Step 1: site.ts에 칩 상수 추가**

`src/data/site.ts` 끝(맨 아래)에 추가:

```ts
// '남는 것' 레일 — 스크롤을 내릴수록 쌓이는 산출물 칩.
// 순서는 processSteps 01~04와 1:1 대응한다(장면 2 공명 계약).
export const railArtifacts = [
  { id: "diagnosis", label: "현장 진단 메모" },
  { id: "curriculum", label: "맞춤 커리큘럼" },
  { id: "templates", label: "실습 자료·템플릿" },
  { id: "checklist", label: "안전 사용 체크리스트" },
] as const;

export type RailArtifactId = (typeof railArtifacts)[number]["id"];

export const railCopy = {
  label: "남는 것",
  ctaListTitle: "이 과정에서 남는 것",
};
```

- [ ] **Step 2: ArtifactRailContext.tsx 작성**

```tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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

  // 모션 축소 설정: 수집 연출 없이 완성 상태를 정적으로 보여준다 (스펙 '정적 표시' 상향)
  useEffect(() => {
    if (reduced) {
      setCollected(railArtifacts.map((artifact) => artifact.id));
    }
  }, [reduced]);

  const collect = useCallback((id: RailArtifactId) => {
    setCollected((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const collectAll = useCallback(() => {
    setCollected(railArtifacts.map((artifact) => artifact.id));
  }, []);

  const resolve = useCallback(() => setResolved(true), []);

  const state = useMemo(
    () => ({ collected, pulsing, resolved, visible }),
    [collected, pulsing, resolved, visible],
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
```

- [ ] **Step 3: CollectTrigger.tsx 작성**

```tsx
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
```

- [ ] **Step 4: ArtifactRail.tsx 작성**

```tsx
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
```

- [ ] **Step 5: MobileChipDock.tsx 작성**

```tsx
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
```

- [ ] **Step 6: globals.css에 아이콘 모드 CSS 추가**

`src/app/globals.css` 맨 아래에 추가:

```css
/* '남는 것' 레일 — 좁은 데스크톱(1024~1279px)·낮은 화면(높이 640px 이하)은 점 모드 */
@media (min-width: 1024px) and (max-width: 1279px), (min-width: 1024px) and (max-height: 640px) {
  .rail-label,
  .rail-chip-label {
    display: none;
  }

  .rail-chip:hover .rail-chip-label {
    display: inline;
  }
}
```

- [ ] **Step 7: StickyCTA에 도크 결합**

`src/components/layout/StickyCTA.tsx` 전체를 다음으로 교체:

```tsx
import { interviewForm, stickyCta } from "@/data/site";
import { MobileChipDock } from "@/components/scroll/MobileChipDock";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 px-4 py-3 text-ivory shadow-soft backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold leading-5 text-mist/75">{stickyCta.label}</p>
          <MobileChipDock />
        </div>
        <a
          href={interviewForm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-ivory px-4 py-2 text-xs font-bold text-ink"
        >
          {stickyCta.cta}
        </a>
      </div>
    </div>
  );
}
```

- [ ] **Step 8: page.tsx에 Provider·Rail 배선**

`src/app/page.tsx` — import 추가:

```tsx
import { ArtifactRailProvider } from "@/components/scroll/ArtifactRailContext";
import { ArtifactRail } from "@/components/scroll/ArtifactRail";
```

MotionProvider 바로 안쪽을 ArtifactRailProvider로 감싸고, `</main>` 뒤에 레일 장착:

```tsx
    <MotionProvider>
      <ArtifactRailProvider>
        <Header />
        <main>
          {/* …기존 섹션 나열 그대로… */}
        </main>
        <ArtifactRail />
        <Footer />
        <StickyCTA />
      </ArtifactRailProvider>
    </MotionProvider>
```

- [ ] **Step 9: 수집 트리거 4곳 배치**

각 파일에 `import { CollectTrigger } from "@/components/scroll/CollectTrigger";` 추가 후, **섹션 최상위 컨테이너의 마지막 자식**으로 배치:

- `OperatingModel.tsx`: `<div className="mx-auto max-w-7xl">`의 마지막(stats 그리드 뒤)에 `<CollectTrigger id="diagnosis" />`
- `SessionTracks.tsx`: `<Section …>`의 마지막 자식(카드 그리드 뒤)에 `<CollectTrigger id="curriculum" />`
- `SystemDepth.tsx`: `<div className="mx-auto max-w-7xl">`의 마지막(인용 카드 뒤)에 `<CollectTrigger id="templates" />`
- `AfterWorkshop.tsx`: `<div className="mx-auto max-w-7xl">`의 마지막(하단 2카드 뒤)에 `<CollectTrigger id="checklist" />`

- [ ] **Step 10: Hero에 레일 가시성 신호 추가**

`src/components/sections/Hero.tsx`에 import 추가·수정:

```tsx
import { m, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";
```

컴포넌트 본문의 `useScroll` 아래에 추가:

```tsx
  const { setVisible } = useRailActions();

  // 히어로 60% 통과 시 레일 등장(스펙 §4) — 되돌리면 다시 숨김. 모션 축소 시에도 동작(정적 레일 표시 신호)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setVisible(v >= 0.6);
  });
```

- [ ] **Step 11: Process에 칩 공명 추가**

`src/components/sections/Process.tsx` — import 추가:

```tsx
import { processSteps, railArtifacts, sectionCopy } from "@/data/site";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";
```

컴포넌트 본문에서 `useMotionValueEvent` 콜백을 다음으로 교체(공명 추가):

```tsx
  const { setPulsing } = useRailActions();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const count = STEP_THRESHOLDS.filter((t) => v >= t).length;
    setLitCount(count);
    // 장면 내부(0<v<0.98)에서는 마지막 점등 단계의 칩이 공명하고, 장면을 벗어나면 멈춘다
    if (reduced || count === 0 || v >= 0.98) {
      setPulsing(null);
    } else {
      setPulsing(railArtifacts[count - 1].id);
    }
  });
```

- [ ] **Step 12: 검증**

Run: `npm run typecheck` → exit 0. Run: `npm run build` → exit 0.
dev 서버(1440px) 확인: 히어로 60% 스크롤 시 좌측에 빈 레일 등장 → OperatingModel·SessionTracks·SystemDepth·AfterWorkshop 절반 통과마다 칩 점등(순서: 진단→커리큘럼→템플릿→체크리스트) → Process 장면 중 점등 단계의 칩 맥동 → 역스크롤에도 수집 유지. 1100px 창·짧은 창에서 점 모드 + hover 라벨. 모바일(375px) 에뮬레이션: 레일 없음, 하단 CTA 바에 점 4개가 수집 시 팝 애니메이션으로 켜짐.

- [ ] **Step 13: Commit**

```bash
git add src/data/site.ts src/components/scroll/ src/app/globals.css src/app/page.tsx src/components/layout/StickyCTA.tsx src/components/sections/
git commit -m "feat: '남는 것' 레일·모바일 도크 — 칩 수집 컨텍스트, 히어로 등장 신호, 장면 2 공명"
```

---

### Task 6: 장면 3(형광펜 하이라이트) + 장면 4(CTA 회수)

**Files:**
- Create: `src/components/scroll/QuoteHighlight.tsx`
- Create: `src/components/scroll/CtaArtifacts.tsx`
- Modify: `src/components/sections/SystemDepth.tsx` (인용 카드 교체)
- Modify: `src/components/sections/ContactCTA.tsx` (회수 리스트 삽입)
- Modify: `docs/superpowers/specs/2026-07-11-scroll-interaction-design.md` (장면 4 표현 수정)

**Interfaces:**
- Consumes: `useRailActions().collectAll / resolve`, `railArtifacts`, `railCopy.ctaListTitle`
- Produces: 없음 (말단 장면)

- [ ] **Step 1: QuoteHighlight.tsx 작성**

```tsx
"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * 장면 3 — '남는 것' 선언 카드. 카드가 화면 중앙에 도달할 때까지의 진행률에 따라
 * 핵심 구절 뒤로 형광펜(scaleX)이 좌→우로 차오른다.
 * 모션 축소 설정 시 형광펜을 처음부터 가득 채워 정적으로 보여준다.
 */
export function QuoteHighlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scaleX = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  return (
    <div ref={ref} className="mt-10 rounded-lg border border-ink/10 bg-ink p-6 text-ivory sm:p-8">
      <p className="max-w-4xl text-2xl font-bold leading-snug">
        DiA의 목표는 좋은 강의가 아니라,{" "}
        <span className="relative inline">
          <m.span
            aria-hidden="true"
            style={reduced ? undefined : { scaleX }}
            className="absolute -inset-x-1 -inset-y-0.5 origin-left rounded bg-teal/40"
          />
          <span className="relative z-10">교육 뒤에도 계속 쓰이는 자료와 습관</span>
        </span>
        입니다.
      </p>
    </div>
  );
}
```

- [ ] **Step 2: SystemDepth의 인용 카드 교체**

`src/components/sections/SystemDepth.tsx` — import 추가:

```tsx
import { QuoteHighlight } from "@/components/scroll/QuoteHighlight";
```

Task 2에서 `<Reveal>`로 감쌌던 하단 인용 카드 블록 전체(`<Reveal><div className="mt-10 rounded-lg border border-ink/10 bg-ink p-6 text-ivory sm:p-8"> … </div></Reveal>`)를 다음 한 줄로 교체:

```tsx
        <QuoteHighlight />
```

(문장 상수화는 QuoteHighlight 내부 JSX가 구절을 분할해야 하므로 예외적으로 컴포넌트에 둔다 — 분할 지점 자체가 연출 사양이다.)

- [ ] **Step 3: CtaArtifacts.tsx 작성**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { m } from "motion/react";
import { railArtifacts, railCopy } from "@/data/site";
import { useRailActions } from "@/components/scroll/ArtifactRailContext";

/**
 * 장면 4 — CTA 회수 리스트. 뷰포트 진입 시 레일을 회수(resolve)하고
 * 미수집 칩을 일괄 수집(collectAll)해 리스트가 항상 완전하게 보이게 한다(스펙 §5).
 * 리스트는 실제 DOM 텍스트 — 스크린리더가 읽는 정보 원본이고, 애니메이션은 시각 레이어다.
 */
export function CtaArtifacts() {
  const ref = useRef<HTMLDivElement>(null);
  const { collectAll, resolve } = useRailActions();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          collectAll();
          resolve();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [collectAll, resolve]);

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
```

- [ ] **Step 4: ContactCTA에 리스트 삽입**

`src/components/sections/ContactCTA.tsx` — import 추가:

```tsx
import { CtaArtifacts } from "@/components/scroll/CtaArtifacts";
```

좌측 패널에서 CTA 버튼 행(`<div className="mt-9 flex …"> … </div>`) **바로 위**에 삽입:

```tsx
            <CtaArtifacts />
```

- [ ] **Step 5: 스펙 문서 장면 4 표현 수정**

`docs/superpowers/specs/2026-07-11-scroll-interaction-design.md` §5 장면 4의 "이동(FLIP 스타일 transform 전환) 후 레일 소멸"을 다음으로 교체(사유 포함):

```
교차 전환(레일 퇴장 + 리스트 순차 정착) 후 레일 소멸. (구현 확정: FLIP 공유 레이아웃은 domMax 기능이 필요해 JS 예산을 초과하므로, domAnimation 범위의 교차 전환으로 대체한다)
```

- [ ] **Step 6: 검증**

Run: `npm run typecheck` → exit 0. Run: `npm run build` → exit 0.
dev 서버 확인: SystemDepth 인용 카드가 화면 중앙으로 오는 동안 형광펜이 좌→우로 차오름. ContactCTA 도달 시 좌측 레일이 퇴장하고 "이 과정에서 남는 것" 4항목이 순차 정착(빠른 스크롤로 칩을 건너뛰어도 4개 전부 표시). 모바일: 하단 도크 점들이 사라지고 리스트만 남음. 모션 축소: 형광펜 정적 만땅, 리스트 페이드만.

- [ ] **Step 7: Commit**

```bash
git add src/components/scroll/QuoteHighlight.tsx src/components/scroll/CtaArtifacts.tsx src/components/sections/SystemDepth.tsx src/components/sections/ContactCTA.tsx docs/superpowers/specs/2026-07-11-scroll-interaction-design.md
git commit -m "feat: 형광펜 하이라이트·CTA 회수 — 장면 3·4, 스펙 장면4 교차 전환으로 확정"
```

---

### Task 7: 종합 검증

**Files:**
- 수정 없음 (검증 전용 — 발견된 결함은 해당 파일 수정 후 `fix:` 커밋)

**Interfaces:**
- Consumes: Task 1~6 전체 결과물
- Produces: 검증 통과 확인 (스펙 §9 이행)

- [ ] **Step 1: 빌드 게이트**

Run: `npm run lint` → Expected: 오류 0 (경고는 기록)
Run: `npm run typecheck` → exit 0
Run: `npm run build` → `out/` 생성, exit 0

- [ ] **Step 2: 데스크톱 시나리오 (1440px)**

dev 서버(3007)에서 위→아래 전체 스크롤 1회: 히어로 스크럽 → 레일 등장 → 칩 4회 수집 → Process 고정·점등·공명 → 형광펜 → CTA 회수·레일 퇴장. 이어서 아래→위 역스크롤: 수집 유지, 히어로 역재생. 앵커 확인: 헤더 메뉴로 #sessions·#process·#contact 이동이 각 섹션 시작점에 정확히 도달.

- [ ] **Step 3: 반응형 스크린샷 (Playwright MCP 또는 수동)**

320 / 768 / 1024 / 1440px에서 각각 페이지 상단·Process 장면·ContactCTA 3컷. 확인 항목: 가로 오버플로 없음, 1024~1279px에서 레일 점 모드, 모바일에서 도크 동작·StickyCTA 겹침 없음.

- [ ] **Step 4: 모션 축소 에뮬레이션**

DevTools Rendering 패널 → `prefers-reduced-motion: reduce` 켜고 새로고침: 히어로 정적(그라데이션 배경), Process 고정 없는 정적 4카드, 레일은 수집 완료 상태 정적 표시, 리빌은 페이드만. 콘솔 에러 0.

- [ ] **Step 5: 성능 확인**

DevTools Performance로 전체 스크롤 녹화 1회: 레이아웃 스래싱(보라색 Layout 폭주) 없음, 스크롤 구간 대체로 60fps(Spline 구간은 씬 자체 비용 제외하고 판단). 번들 확인: `npm run build` 출력의 First Load JS 증가분이 이전 대비 +25KB(gzip) 이내인지 기록.

- [ ] **Step 6: 결과 기록**

발견된 결함이 있으면 수정 → `fix:` 커밋 후 해당 스텝 재확인. 전부 통과하면 이 계획 파일의 체크박스를 완료 처리하고 종료. (push는 사용자 확인 후 별도 진행)
