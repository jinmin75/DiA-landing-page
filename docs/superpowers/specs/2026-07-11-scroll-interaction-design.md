---
created: 2026-07-11
topic: DiA 랜딩페이지 스크롤 인터랙션 설계
tags:
  - dia-landingpage
  - scroll-interaction
  - scrollytelling
  - design-spec
status: approved-pending-implementation
---

# 스크롤 인터랙션 설계: "스크롤할수록, 남습니다"

## 1. 목표와 컨셉

DiA 랜딩페이지의 핵심 메시지는 "강의로 끝나지 않습니다 — 교육 뒤에 남는 것"이다. 본 설계는 스크롤 경험 자체가 이 약속을 시연하도록 만든다. 방문자가 페이지를 내려가는 동안 각 섹션이 약속하는 산출물이 화면에 **칩(chip)으로 쌓이고**, 마지막 상담 CTA에서 "이 과정에서 남는 것"으로 회수된다. 스크롤이 곧 브랜드 증명이 되는 구조다.

지향 강도는 "은은한 전반 + 핵심 장면 강조"의 계단식 배분이다. 모든 섹션이 자연스러운 진입 애니메이션을 갖고, 그 위에 네 개의 장면(히어로 전환, 4단계 스크롤리텔링, 형광펜 하이라이트, CTA 회수)이 서사를 만든다.

**설계 불변 원칙: 전 환경 상향.** 어떤 환경(모바일·노트북·모션 축소 설정)도 "기능이 빠진 버전"을 받지 않는다. 형태는 환경에 맞게 달라지되 모든 환경이 현재보다 나은 경험을 받는다.

## 2. 범위

- 대상: 메인 페이지(`src/app/page.tsx`)의 14개 섹션. 세션 상세 페이지(`/sessions/[slug]`)는 이번 범위에서 제외한다(후속 과제).
- 기술: Motion 라이브러리(구 Framer Motion)를 LazyMotion 부분 로딩으로 도입. 추가 JS 예산 gzip 약 15~18KB.
- 전제: Next.js 16 정적 export(`output: 'export'`) 유지, 기존 Spline 3D 히어로(약 3.5MB)는 변경하지 않는다.

## 3. 아키텍처

새 코드는 `src/components/scroll/`에 모은다.

| 유닛 | 역할 | 의존 |
| --- | --- | --- |
| `MotionProvider.tsx` | LazyMotion(domAnimation) + MotionConfig(`reducedMotion: "user"`) 전역 래퍼 | motion |
| `Reveal.tsx` | 뷰포트 진입 시 페이드·상승 범용 래퍼. `stagger`(순차)·`delay`·`as` 옵션 | MotionProvider |
| `ArtifactRailContext.tsx` | 칩 수집 상태(어떤 칩이 수집됐는지) 전역 공유. `collect(chipId)` 디스패치 | React context |
| `ArtifactRail.tsx` | 데스크톱 좌측 고정 레일 UI. `aria-hidden`(장식 — 정보는 본문에 존재) | RailContext |
| `MobileChipDock.tsx` | 모바일: 칩이 StickyCTA 바로 수집되는 도크 UI | RailContext, StickyCTA |
| `CollectTrigger.tsx` | 섹션 통과 시점에 `collect()`를 1회 발화하는 헬퍼(뷰포트 교차 기반) | RailContext |

(구현 확정: 당초 계획했던 `useSectionProgress` 래퍼는 장면마다 offset이 달라 실익이 없어 만들지 않는다 — 각 장면이 Motion `useScroll`을 직접 사용한다.)

수정 대상 기존 파일: `Hero.tsx`·`HeroBackdrop.tsx`(장면 1), `Process.tsx`(장면 2), `SystemDepth.tsx`(장면 3), `ContactCTA.tsx`(장면 4), `StickyCTA.tsx`(모바일 도크 결합), `page.tsx`(프로바이더·레일 장착), `src/data/site.ts`(칩 상수), 나머지 섹션들(Reveal 래핑).

## 4. 서사 장치: '남는 것' 레일

### 칩 4종 (site.ts에 `railArtifacts` 상수로 추가)

| 칩 | 수집 시점(섹션 통과) | 근거 카피 |
| --- | --- | --- |
| 현장 진단 메모 | OperatingModel | "먼저 현장의 일을 듣고 … 나눈 뒤" |
| 맞춤 커리큘럼 | SessionTracks | "대상에 맞게 다르게 가르칩니다" |
| 실습 자료·템플릿 | SystemDepth | "강의보다 중요한 것은 실제로 쓰는 자료" |
| 안전 사용 체크리스트 | AfterWorkshop | "민감한 현장일수록 기준이 필요합니다" |

### 수명주기

1. **등장:** 히어로 스크롤 진행률 약 60% 시점에 레일이 나타난다 — "남는 것" 라벨 + 빈 슬롯 4개. 히어로 카피 "강의로 끝나지 않습니다"가 한 약속의 시각화다.
2. **수집:** 위 표의 각 섹션을 통과할 때 해당 칩이 슬롯에 채워진다. 통과 판정은 "섹션 하단이 뷰포트 중앙선 위로 올라온 시점"(섹션을 절반 이상 지나침)으로 하며, 1회성이고 역스크롤 시에도 유지된다.
3. **공명:** 진행 과정(Process) 스크롤리텔링에서 각 단계가 점등될 때, 대응 칩이 레일에서 맥동(pulse)하며 단계와 산출물의 연결을 보여준다.
4. **회수:** ContactCTA 도달 시 칩 4개가 CTA 카드 옆 "이 과정에서 남는 것" 목록으로 정착하고 레일은 사라진다.

## 5. 장면별 명세

### 장면 1 — 히어로 전환 (강)

히어로 섹션 스크롤 진행률에 따라: Spline 군중 래퍼 scale 1→1.06, 상단 어둠 오버레이 opacity 0→0.5(멀어지는 인상), 카피 블록 translateY 0→-40px·opacity 1→0. 진행률 약 60%에서 레일 등장. 전 구간 스크럽(역재생 가능). 스크롤 납치 없음 — 히어로 높이는 현행 유지, 추가 고정 없음.

### 장면 2 — 진행 과정 4단계 스크롤리텔링 (강)

외곽 래퍼 높이 데스크톱 300vh·모바일 200dvh, 내부 `position: sticky; top: 0`으로 화면 고정. 진행률을 4등분해 각 구간에서 해당 단계 카드가 점등(opacity 0.3→1, translateY 12px→0)되고 이전 단계는 유지(dim 처리 아님 — 쌓이는 인상). 각 구간 종료 시 레일의 대응 칩 맥동. 데스크톱은 4카드 가로 배열에 좌→우 점등, 모바일은 세로 스택에 상→하 점등.

### 장면 3 — "남는 것" 선언 하이라이트 (중)

SystemDepth 하단 인용 카드("좋은 강의가 아니라, 교육 뒤에도 계속 쓰이는 자료와 습관")의 핵심 구절 뒤에 형광펜 레이어(절대배치 span). 섹션 진행률에 따라 `transform: scaleX(0→1)`, `transform-origin: left`. 색은 기존 팔레트의 teal 계열 반투명.

### 장면 4 — CTA 회수 (중)

ContactCTA 뷰포트 진입 시: 데스크톱 — 레일 칩들이 CTA 카드 좌측 "이 과정에서 남는 것" 리스트 위치로 교차 전환(레일 퇴장 + 리스트 순차 정착) 후 레일 소멸. (구현 확정: FLIP 공유 레이아웃은 domMax 기능이 필요해 JS 예산을 초과하므로, domAnimation 범위의 교차 전환으로 대체한다) 모바일 — StickyCTA 도크에 모인 아이콘 4개가 확장되어 같은 리스트로 정착. 미수집 칩(빠른 스크롤로 건너뛴 경우)은 이 시점에 일괄 수집 처리해 리스트가 항상 완전하게 보이도록 한다.

### 전반 — 진입 리빌 (약)

나머지 모든 섹션의 헤더·카드 그리드를 `Reveal`로 래핑: opacity 0→1 + translateY 16px→0, 350ms, ease-out, `once: true`. 카드 그리드는 60ms 간격 순차(stagger). SessionTracks 7종 카드도 이 방식(별도 갤러리 연출 없음 — 산만함 회피 결정). **예외: Hero와 ProofStrip은 첫 화면(above-the-fold)이므로 진입 애니메이션을 걸지 않는다.**

## 6. 환경별 상향 매트릭스

| 환경 | 레일/도크 | 장면 2 고정 | 장면 1·3 | 전반 리빌 |
| --- | --- | --- | --- | --- |
| 데스크톱(≥1280px, 높이 ≥640px) | 좌측 레일(칩+라벨) | 300vh 고정 | 전체 | 전체 |
| 좁은 데스크톱(1024~1279px)·노트북(높이 <640px) | 레일 아이콘 모드(점 4개, hover 시 라벨) — 본문과의 겹침 방지 | 동일 | 전체 | 전체 |
| 모바일·태블릿(<1024px) | **StickyCTA 도크 수집**(칩이 하단 CTA 바에 아이콘으로 쌓임) | 200dvh 고정 | 전체 | 전체 |
| 모션 축소 설정(`prefers-reduced-motion`) | 레일/도크 정적 표시(수집 완료 상태로 고정 노출) | 고정 해제, 정적 4카드 | 이동·확대 없이 **페이드 전용** | 페이드 전용 |
| JS 미실행(noscript/일부 봇) | 미표시 | 정적 | 정적 | `<noscript>` CSS로 전 요소 즉시 표시 — 숨김 잔존 금지 |

모션 축소는 사용자가 OS에서 명시적으로 켠 접근성 설정(전정기관 장애 등)이므로 이동성 모션만 제거하고, 밝기 전환(페이드)은 유지해 해당 그룹도 현재보다 나은 경험을 받는다.

## 7. 성능 예산과 규율

- 추가 JS: LazyMotion(domAnimation) 기준 gzip 15~18KB를 목표했으나 **실측 +57KB**(랜딩 첫 로드 194.8→251.4KB gzip). 원인: Next 16 Turbopack이 motion 내부를 문서 수준으로 트리셰이킹하지 못함(번들에 drag·projection 계열 코드 포함 확인). 완화 시도 2종 무효: `optimizePackageImports`(변화 없음), 기능 묶음 비동기 로딩(프리로드로 상쇄). 수용 근거: 이 페이지의 지배 자산은 3.5MB Spline 씬이고 JS 증가분은 정적 CDN 캐시 대상. 후속 옵션: 무의존(IntersectionObserver+CSS) 경량화 리팩터. `motion/react`의 `m` 컴포넌트만 사용(`motion` 전체 import 금지)은 유지.
- 애니메이션 속성: `transform`·`opacity`·`clip-path`만. 레이아웃 속성(width/height/top/margin) 애니메이션 금지.
- 스크롤 처리: 직접 스크롤 리스너 금지. Motion `useScroll`(rAF 일괄 처리)과 IntersectionObserver만 사용.
- `will-change`: 활성 장면 요소에만 부여, 장면 종료 시 해제.
- 고정 연출: CSS `sticky` 전용. JS 스크롤 위치 조작(스크롤 납치) 금지 — 스크롤바 길이·키보드 PgDn·앵커 이동(#sessions 등)이 평소처럼 동작해야 한다.
- Spline 씬 로딩 경로 변경 없음.

## 8. 접근성

- `MotionConfig reducedMotion="user"` 전역 1곳 + 기존 `useReducedMotion` 훅으로 장면 2 고정 해제 분기.
- 레일/도크는 `aria-hidden="true"` — 모든 정보는 본문 섹션에 이미 존재하므로 중복 낭독 방지.
- ContactCTA의 "이 과정에서 남는 것" 리스트는 실제 DOM 텍스트로 렌더(스크린리더 접근 가능) — 애니메이션은 그 위 시각 레이어만 담당.
- 색 대비: 칩·하이라이트는 기존 팔레트 내에서 WCAG AA 대비 확보.

## 9. 검증 계획

1. `npm run build` 정적 export 통과(전 커밋 공통 게이트).
2. Playwright: 320/768/1024/1440px 스크린샷, `prefers-reduced-motion` 에뮬레이션 상태 스크린샷, 앵커 이동(#sessions, #process, #model) 동작 확인, 스크롤 후 ContactCTA 리스트 완전성 확인.
3. DevTools 성능 기록으로 스크롤 중 프레임 확인(데스크톱 + 모바일 에뮬레이션·실기기 1회).
4. 시각 회귀: 각 장면 전/후 스크린샷을 커밋별로 보관.

## 10. 구현 순서 (커밋 단위)

1. `feat: Motion 인프라` — MotionProvider + noscript 안전장치.
2. `feat: 전 섹션 진입 리빌` — Reveal/RevealItem, Section 헤더 공용 적용.
3. `feat: 히어로 스크롤 전환` — 장면 1.
4. `feat: 진행 과정 스크롤리텔링` — 장면 2(레일 없이 점등까지).
5. `feat: 남는 것 레일·모바일 도크` — RailContext, ArtifactRail, MobileChipDock, 수집 트리거, 장면 2 공명.
6. `feat: 하이라이트·CTA 회수` — 장면 3·4.

각 커밋은 독립 롤백 가능해야 하며, 커밋 전 빌드 게이트를 통과해야 한다.

> [!warning] 한계와 주의
>
> - Spline 씬(외부 CDN 로드)의 프레임 비용은 본 설계 범위 밖이다. 스크롤 연출과 겹쳐 저사양 기기에서 히어로 구간 프레임이 낮아질 수 있으며, 실기기 측정 후 필요 시 히어로 전환의 스크럽 밀도를 낮춘다.
> - 정적 export 특성상 모든 연출은 클라이언트 사이드다. 첫 페인트 직후 아주 짧은 순간 리빌 대상이 숨김 상태로 보일 수 있는데, above-the-fold 제외 규칙과 noscript 안전장치로 체감을 최소화한다.
> - 공수는 표준적 진입 애니메이션 대비 약 2.5배로 추정한다(레일·도크·장면 4종). 근거는 유닛 수 기준 추정이며 실제 편차가 있을 수 있다.
