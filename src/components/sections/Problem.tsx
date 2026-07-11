import { problems, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function Problem() {
  return (
    <Section
      id="problem"
      eyebrow={sectionCopy.problem.eyebrow}
      title={sectionCopy.problem.title}
      description={sectionCopy.problem.description}
      tone="ivory"
    >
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
    </Section>
  );
}
