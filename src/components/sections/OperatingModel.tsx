import { modelStats, operatingModelFeatures } from "@/data/site";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";
import { CollectTrigger } from "@/components/scroll/CollectTrigger";

export function OperatingModel() {
  return (
    <section id="model" className="bg-ink px-5 py-20 text-ivory sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">DiA가 돕는 방식</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              우리 일에 맞는 AI 활용법을 찾습니다.
            </h2>
            <p className="mt-6 text-lg leading-8 text-mist/70">
              먼저 현장의 일을 듣고, 반복 업무와 검토가 필요한 일을 나눈 뒤, 교육과 자료로 정리합니다.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex rounded-full bg-ivory px-6 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              제공 내용 보기
            </a>
          </Reveal>

          <Reveal stagger={0.06}>
            <div className="grid gap-4 sm:grid-cols-2">
              {operatingModelFeatures.map((feature, index) => (
                <RevealItem key={feature.title}>
                  <article className="rounded-lg border border-white/10 bg-white/[0.07] p-6">
                    <p className="font-display text-3xl font-bold text-teal">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-5 text-2xl font-bold leading-tight text-ivory">{feature.title}</h3>
                    <p className="mt-4 leading-7 text-mist/65">{feature.description}</p>
                  </article>
                </RevealItem>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal stagger={0.06}>
          <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {modelStats.map((stat) => (
              <RevealItem key={stat.label}>
                <p className="font-display text-4xl font-extrabold tracking-tight text-ivory sm:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-mist/55">{stat.label}</p>
              </RevealItem>
            ))}
          </div>
        </Reveal>

        <CollectTrigger id="diagnosis" />
      </div>
    </section>
  );
}