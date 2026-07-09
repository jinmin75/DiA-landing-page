import { promoHighlights } from "@/data/site";

export function PromoHighlights() {
  return (
    <section className="border-y border-ink/10 bg-white px-5 py-8 text-ink sm:px-8 lg:py-10">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">교육이 남기는 것</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
            교육 후에도 바로 쓰는 결과물을 만듭니다.
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {promoHighlights.map((item) => (
            <article key={item.title} className="rounded-lg border border-ink/10 bg-ivory p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{item.label}</p>
              <h3 className="mt-3 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/65">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}