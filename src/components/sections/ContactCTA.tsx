import { contactCopy } from "@/data/site";

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[#fbfaf6] px-5 py-20 text-ink sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-lg bg-ink text-ivory shadow-soft">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">상담 문의</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">{contactCopy.title}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist/75">{contactCopy.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${contactCopy.email}`}
                className="inline-flex items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-bold text-ink transition hover:bg-white"
              >
                {contactCopy.cta}
              </a>
              <div className="text-sm leading-6 text-mist/60">
                <p>{contactCopy.email}</p>
                <p>{contactCopy.altEmail}</p>
              </div>
            </div>
          </div>
          <div className="bg-teal p-8 text-white sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">문의 후 진행</p>
            <div className="mt-8 grid gap-4">
              {["분야와 대상 확인", "현재 업무 흐름 진단", "교육과 결과물 제안"].map((item, index) => (
                <div key={item} className="rounded-md bg-white/10 p-4">
                  <p className="text-sm font-bold text-white/65">0{index + 1}</p>
                  <p className="mt-2 text-xl font-bold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}