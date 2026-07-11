import { founderPoints, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function FounderTeam() {
  return (
    <Section
      id="team"
      eyebrow={sectionCopy.founder.eyebrow}
      title={sectionCopy.founder.title}
      description={sectionCopy.founder.description}
      tone="dark"
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
        <Reveal>
          <div className="rounded-lg border border-white/10 bg-white/[0.06] p-7">
            <p className="font-display text-5xl font-extrabold tracking-tight text-ivory">DiA</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              Design Trends, Develop Values
            </p>
            <p className="mt-8 text-lg leading-8 text-mist/75">
              빠르게 변하는 AI의 흐름을 읽고, 각 현장이 지켜야 할 가치와 바로 실행할 방법을 함께 만듭니다.
            </p>
          </div>
        </Reveal>
        <Reveal stagger={0.06}>
          <div className="grid gap-4">
            {founderPoints.map((point) => (
              <RevealItem key={point}>
                <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
                  <p className="leading-8 text-mist/80">{point}</p>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
