import { interviewForm, stickyCta } from "@/data/site";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 px-4 py-3 text-ivory shadow-soft backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <p className="text-xs font-semibold leading-5 text-mist/75">{stickyCta.label}</p>
        <a
          href={interviewForm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-ivory px-4 py-2 text-xs font-bold text-ink"
        >
          {stickyCta.cta}
        </a>
      </div>
    </div>
  );
}