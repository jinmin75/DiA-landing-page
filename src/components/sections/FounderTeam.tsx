import Image from "next/image";
import { sectionCopy, teamMembers } from "@/data/site";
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
        <Reveal className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.06] p-7">
            <p className="font-display text-5xl font-extrabold tracking-tight text-ivory">DiA</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              Design Trends, Develop Values
            </p>
            <p className="mt-8 text-lg leading-8 text-mist/75">
              빠르게 변하는 AI의 흐름을 읽고, 각 현장이 지켜야 할 가치와 바로 실행할 방법을 함께 만듭니다.
            </p>
          </div>
        </Reveal>
        <Reveal stagger={0.06} className="h-full">
          <div className="grid h-full gap-4 sm:grid-cols-2">
            {teamMembers.map((member) => (
              <RevealItem key={member.name} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.06]">
                  <div className="relative aspect-square overflow-hidden bg-white/[0.04]">
                    {member.imageFit === "contain" ? (
                      <Image
                        src={member.image}
                        alt=""
                        fill
                        aria-hidden="true"
                        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
                        className="scale-110 object-cover opacity-55 blur-xl"
                      />
                    ) : null}
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
                      style={{
                        transform: `scale(${member.imageScale})`,
                        transformOrigin: "center top",
                      }}
                      className={
                        member.imageFit === "contain"
                          ? "object-contain object-center"
                          : "object-cover object-top"
                      }
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
                      {member.label}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ivory">
                      {member.name}
                    </h3>
                    <p className="mt-6 text-sm font-bold text-mist">{member.siteName}</p>
                    <p className="mt-3 flex-1 leading-7 text-mist/70">{member.description}</p>
                    <a
                      href={member.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} 블로그 새 창에서 보기`}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-ivory transition hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
                    >
                      블로그 보기
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
