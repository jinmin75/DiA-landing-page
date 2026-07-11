import { sectionCopy, services } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";

export function Services() {
  return (
    <Section
      id="offers"
      eyebrow={sectionCopy.services.eyebrow}
      title={sectionCopy.services.title}
      description={sectionCopy.services.description}
    >
      <Reveal stagger={0.06}>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <RevealItem key={service.title}>
              <article className="rounded-lg bg-white p-7 shadow-soft">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">{service.kicker}</p>
                <h3 className="mt-4 text-2xl font-bold text-navy">{service.title}</h3>
                <p className="mt-4 min-h-28 leading-7 text-ink/65">{service.description}</p>
                <ul className="mt-6 space-y-3">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink/75">
                      <span className="mt-2 size-1.5 rounded-full bg-violet" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-md bg-ivory px-4 py-3 text-sm leading-6 text-ink/75">
                  <span className="font-bold text-navy">남는 자료 </span>
                  {service.output}
                </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
