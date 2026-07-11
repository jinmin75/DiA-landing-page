import Link from "next/link";
import { sectionCopy, sessionPages } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/scroll/Reveal";
import { CollectTrigger } from "@/components/scroll/CollectTrigger";

export function SessionTracks() {
  return (
    <Section
      id="sessions"
      eyebrow={sectionCopy.sessions.eyebrow}
      title={sectionCopy.sessions.title}
      description={sectionCopy.sessions.description}
      tone="ivory"
    >
      <Reveal>
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2" aria-label="분야별 교육 바로가기">
          {sessionPages.map((track) => (
            <Link
              key={track.slug}
              href={`/sessions/${track.slug}`}
              className="shrink-0 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-bold text-ink/70 transition hover:border-teal hover:text-teal"
            >
              {track.title}
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal stagger={0.06}>
        <div className="grid gap-5 lg:grid-cols-2">
          {sessionPages.map((track) => (
            <RevealItem key={track.slug}>
              <article className="grid gap-6 rounded-lg border border-ink/10 bg-white p-6 shadow-soft sm:grid-cols-[0.72fr_1fr] sm:p-7">
                <div className="rounded-md bg-navy p-5 text-ivory">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{track.label}</p>
                  <h3 className="mt-4 text-2xl font-bold leading-tight">{track.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-mist/70">{track.audience}</p>
                </div>
                <div>
                  <p className="leading-7 text-ink/70">{track.description}</p>
                  <div className="mt-5 grid gap-2">
                    {track.modules.map((module) => (
                      <div key={module} className="rounded-md bg-ivory px-4 py-2 text-sm font-semibold text-ink/70">
                        {module}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-md border border-teal/30 bg-teal/10 px-4 py-3 text-sm leading-6 text-ink/75">
                    <span className="font-bold text-navy">남는 자료 </span>
                    {track.deliverables}
                  </div>
                  <Link
                    href={`/sessions/${track.slug}`}
                    className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory transition hover:bg-navy"
                  >
                    자세히 보기
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </Reveal>

      <CollectTrigger id="curriculum" />
    </Section>
  );
}