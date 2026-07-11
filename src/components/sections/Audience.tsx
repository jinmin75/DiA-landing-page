import { audiences, sectionCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function Audience() {
  return (
    <Section
      id="audience"
      eyebrow={sectionCopy.audience.eyebrow}
      title={sectionCopy.audience.title}
      tone="dark"
    >
      <Reveal stagger={0.06}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <RevealItem key={audience}>
              <div className="rounded-lg border border-white/10 bg-white/[0.06] px-5 py-6 text-lg font-semibold text-mist">
                {audience}
              </div>
            </RevealItem>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
