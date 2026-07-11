import { sectionCopy, systemCapabilities } from "@/data/site";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";
import { CollectTrigger } from "@/components/scroll/CollectTrigger";
import { QuoteHighlight } from "@/components/scroll/QuoteHighlight";

export function SystemDepth() {
  return (
    <section id="services" className="bg-[#fbfaf6] px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">제공 내용</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
              강의보다 중요한 것은 실제로 쓰는 자료입니다.
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink/70">{sectionCopy.services.description}</p>
          </div>
        </Reveal>

        <Reveal stagger={0.06}>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {systemCapabilities.map((capability) => (
              <RevealItem key={capability.title}>
                <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
                  <div className="mb-5 size-10 rounded-md bg-teal/10" />
                  <h3 className="text-xl font-bold leading-tight text-navy">{capability.title}</h3>
                  <p className="mt-3 leading-7 text-ink/65">{capability.description}</p>
                </article>
              </RevealItem>
            ))}
          </div>
        </Reveal>

        <QuoteHighlight />

        <CollectTrigger id="templates" />
      </div>
    </section>
  );
}