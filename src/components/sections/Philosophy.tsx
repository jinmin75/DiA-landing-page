import { principles, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function Philosophy() {
  return (
    <Section
      id="philosophy"
      eyebrow={sectionCopy.philosophy.eyebrow}
      title={sectionCopy.philosophy.title}
      tone="light"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <div className="rounded-lg bg-navy p-7 text-ivory shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              책임 있는 AI 활용
            </p>
            <p className="mt-5 text-2xl font-semibold leading-9">
              DiA는 AI가 사람의 판단을 대신하지 않도록 가르칩니다. 대신 더 잘 정리하고, 더 잘 검토하게 돕습니다.
            </p>
          </div>
        </Reveal>
        <Reveal stagger={0.06}>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <RevealItem key={principle}>
                <div className="rounded-lg border border-ink/10 bg-white p-6">
                  <p className="text-lg font-semibold leading-8 text-ink">{principle}</p>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}