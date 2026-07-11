import { contactCopy, interviewForm } from "@/data/site";
import { Reveal } from "@/components/scroll/Reveal";
import { CtaArtifacts } from "@/components/scroll/CtaArtifacts";

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[#fbfaf6] px-5 py-20 text-ink sm:px-8 lg:py-28">
      <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-lg bg-ink text-ivory shadow-soft">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10 lg:p-14">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">상담 문의</p>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{contactCopy.title}</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-mist/75">{contactCopy.description}</p>
              <CtaArtifacts />
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={interviewForm.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-bold text-ink transition hover:bg-white"
                >
                  {contactCopy.cta}
                </a>
                <p className="max-w-xs text-sm leading-6 text-mist/60">{contactCopy.note}</p>
              </div>
            </div>
            <div className="bg-teal p-8 text-white sm:p-10 lg:p-14">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">신청 후 진행</p>
              <div className="mt-8 grid gap-4">
                {["사전 인터뷰 작성", "내용 검토 후 회신", "교육과 결과물 제안"].map((item, index) => (
                  <div key={item} className="rounded-md bg-white/10 p-4">
                    <p className="text-sm font-bold text-white/65">0{index + 1}</p>
                    <p className="mt-2 text-xl font-bold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}