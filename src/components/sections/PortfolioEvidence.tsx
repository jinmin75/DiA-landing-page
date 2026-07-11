import { portfolioClients, portfolioSignals, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function PortfolioEvidence() {
  return (
    <Section
      id="portfolio"
      eyebrow={sectionCopy.portfolio.eyebrow}
      title={sectionCopy.portfolio.title}
      description={sectionCopy.portfolio.description}
      tone="dark"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <aside className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">적용할 수 있는 분야</p>
            <h3 className="mt-4 text-3xl font-bold leading-tight text-ivory">
              비슷한 고민에 맞춰 제안합니다.
            </h3>
            <p className="mt-4 leading-7 text-mist/65">
              아래 사례와 비슷한 고민이 있다면, 대상과 상황에 맞춰 교육과 상담을 구성합니다.
            </p>
            <div className="mt-6 grid gap-2">
              {portfolioClients.map((client) => (
                <div key={client} className="rounded-md bg-ink/70 px-4 py-3 text-sm font-semibold text-mist/75">
                  {client}
                </div>
              ))}
            </div>
          </aside>
        </Reveal>
        <Reveal stagger={0.06}>
          <div className="grid gap-4 md:grid-cols-2">
            {portfolioSignals.map((item) => (
              <RevealItem key={item.title}>
                <article className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
                  <h3 className="text-xl font-bold text-ivory">{item.title}</h3>
                  <p className="mt-3 leading-7 text-mist/65">{item.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-teal/15 px-3 py-1 text-xs font-bold text-teal">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}