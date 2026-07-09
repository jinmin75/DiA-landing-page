import { processSteps, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow={sectionCopy.process.eyebrow}
      title={sectionCopy.process.title}
      description={sectionCopy.process.description}
      tone="ivory"
    >
      <div className="grid gap-4 lg:grid-cols-4">
        {processSteps.map((step) => (
          <article key={step.step} className="rounded-lg border border-ink/10 bg-white p-6">
            <p className="font-display text-4xl font-bold text-teal">{step.step}</p>
            <h3 className="mt-5 text-xl font-bold text-navy">{step.title}</h3>
            <p className="mt-4 leading-7 text-ink/65">{step.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
