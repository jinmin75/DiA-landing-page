import { credibilityMarks, proofStats } from "@/data/site";

export function ProofStrip() {
  return (
    <section className="border-y border-ink/10 bg-white px-5 py-10 text-ink sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">적용 분야</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-navy sm:text-3xl">
              여러 현장에서 AI 교육을 진행해 왔습니다.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {proofStats.map((stat) => (
              <div key={stat.label} className="rounded-md border border-ink/10 bg-ivory px-5 py-4">
                <p className="font-display text-3xl font-extrabold tracking-tight text-navy">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-ink/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {credibilityMarks.map((mark) => (
            <span
              key={mark}
              className="rounded-full border border-ink/10 bg-mist px-4 py-2 text-sm font-semibold text-ink/70"
            >
              {mark}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}