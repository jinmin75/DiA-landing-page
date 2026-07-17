import { processSteps, sectionCopy } from "@/data/site";

type ProcessStep = (typeof processSteps)[number];

export function Process() {
  return (
    <section id="process" className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <ProcessHeader />
        <div className="grid gap-4 lg:grid-cols-4">
          {processSteps.map((step) => (
            <ProcessCard key={step.step} step={step} />
          ))}
        </div>
      </div>
    </section>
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

function ProcessCard({ step }: { step: ProcessStep }) {
  return (
    <article data-process-card className="rounded-lg border border-ink/10 bg-white p-6">
      <p className="font-display text-4xl font-bold text-teal">{step.step}</p>
      <h3 className="mt-5 text-xl font-bold text-navy">{step.title}</h3>
      <p className="mt-4 leading-7 text-ink/65">{step.description}</p>
    </article>
  );
}
