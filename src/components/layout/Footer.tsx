import Image from "next/image";
import { navItems } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-10 text-mist/70 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="inline-flex rounded-lg bg-white p-3">
            <Image
              src="/images/dia-logo-official.png"
              alt="DiA AI Edu. Solution - Design Trends, Develop Values"
              width={1683}
              height={1014}
              className="h-auto w-48 max-w-full"
            />
          </div>
          <p className="mt-5 text-base font-bold text-ivory">DiA AI Edu. Solution</p>
          <p className="mt-2 max-w-sm text-sm leading-6">
            지능적으로 개발하고, 진정성 있게 적용합니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {navItems.slice(1).map((item) => (
            <a key={item.href} href={item.href} className="text-sm transition hover:text-ivory">
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 DiA AI Edu. Solution. All rights reserved.</p>
        <p>AI 교육, 컨설팅, 업무자동화 설계.</p>
      </div>
    </footer>
  );
}