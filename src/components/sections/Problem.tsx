import { problems, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";

export function Problem() {
  return (
    <Section
      id="problem"
      eyebrow={sectionCopy.problem.eyebrow}
      title={sectionCopy.problem.title}
      description={sectionCopy.problem.description}
      tone="ivory"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {problems.map((problem) => (
          <article key={problem.title} className="rounded-lg border border-ink/10 bg-white p-6">
            <h3 className="text-xl font-bold text-navy">{problem.title}</h3>
            <p className="mt-4 leading-7 text-ink/65">{problem.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
