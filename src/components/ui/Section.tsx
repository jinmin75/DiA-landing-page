import type { ReactNode } from "react";
import { Reveal } from "@/components/scroll/Reveal";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  tone?: "light" | "dark" | "ivory";
};

const toneClass = {
  light: "bg-mist text-ink",
  dark: "bg-ink text-ivory",
  ivory: "bg-ivory text-ink",
};

export function Section({ id, eyebrow, title, description, children, tone = "light" }: SectionProps) {
  return (
    <section id={id} className={`${toneClass[tone]} px-5 py-20 sm:px-8 lg:py-28`}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title || description) && (
          <Reveal className="mb-12 max-w-3xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-inherit sm:text-5xl">
                {title}
              </h2>
            )}
            {description && <p className="mt-5 text-lg leading-8 opacity-75">{description}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
