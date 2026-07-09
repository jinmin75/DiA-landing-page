import { heroCopy, interviewForm } from "@/data/site";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#141d33] text-ivory"
    >
      <HeroBackdrop />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 lg:py-32">
        <div className="pointer-events-auto max-w-3xl">
          <p className="inline-block rounded-full border border-ivory/20 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/80 backdrop-blur-sm sm:text-xs">
            {heroCopy.announcement}
          </p>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-[#F5A000]">
            {heroCopy.eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-ivory drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl">
            {heroCopy.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/75 sm:text-xl">
            {heroCopy.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={interviewForm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#F5A000] px-6 py-3 text-sm font-bold text-ink transition hover:bg-[#ffb42a]"
            >
              {heroCopy.primaryCta}
            </a>
            <a
              href="#sessions"
              className="inline-flex items-center justify-center rounded-full border border-ivory/25 bg-white/5 px-6 py-3 text-sm font-bold text-ivory backdrop-blur-sm transition hover:border-ivory/60 hover:bg-white/10"
            >
              {heroCopy.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
