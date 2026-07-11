import { afterWorkshopItems, platformPrinciples } from "@/data/site";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";
import { CollectTrigger } from "@/components/scroll/CollectTrigger";

export function AfterWorkshop() {
  return (
    <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">교육 그 다음</p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
                배운 내용을 바로 쓰게 합니다.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                교육 뒤에는 템플릿, 루틴, 검토 기준이 남아야 합니다.
              </p>
            </div>
          </Reveal>
          <Reveal stagger={0.06}>
            <div className="grid gap-4">
              {afterWorkshopItems.map((item) => (
                <RevealItem key={item.title}>
                  <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
                    <h3 className="text-2xl font-bold text-navy">{item.title}</h3>
                    <p className="mt-3 leading-7 text-ink/65">{item.description}</p>
                  </article>
                </RevealItem>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal stagger={0.1}>
          <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1fr]">
            <RevealItem key="tools">
              <div className="rounded-lg bg-white p-7 shadow-soft">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">지금 쓰는 도구에서 시작</p>
                <h3 className="mt-4 text-3xl font-bold leading-tight text-navy">이미 쓰는 도구 위에 얹습니다.</h3>
                <p className="mt-4 leading-7 text-ink/65">
                  Notion, 문서, 슬라이드, 이메일 등 현재 쓰는 흐름에서 시작합니다. 필요한 경우 웹앱 구상까지 확장합니다.
                </p>
              </div>
            </RevealItem>
            <RevealItem key="safety">
              <div className="rounded-lg bg-ink p-7 text-ivory shadow-soft">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">안전한 사용 기준</p>
                <h3 className="mt-4 text-3xl font-bold leading-tight">민감한 현장일수록 기준이 필요합니다.</h3>
                <div className="mt-6 grid gap-3">
                  {platformPrinciples.map((principle) => (
                    <div key={principle} className="rounded-md border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-bold text-mist/75">
                      {principle}
                    </div>
                  ))}
                </div>
              </div>
            </RevealItem>
          </div>
        </Reveal>

        <CollectTrigger id="checklist" />
      </div>
    </section>
  );
}