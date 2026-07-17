import Image from "next/image";
import Link from "next/link";
import { interviewForm, navItems } from "@/data/site";

const toHomeAnchor = (href: string) => (href.startsWith("#") ? `/${href}` : href);

export function Header() {
  const sectionNavItems = navItems.slice(1);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-[#fbfaf6] text-ink lg:bg-[#fbfaf6]/95 lg:backdrop-blur-xl">
      <div className="border-b border-ink/10 bg-ink px-5 py-1.5 text-ivory sm:px-8 sm:py-2">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 text-center text-xs font-semibold sm:text-sm">
          <span className="hidden size-2 rounded-full bg-[#F5A000] sm:inline-block" />
          <span>DiA AI 교육·컨설팅 안내</span>
          <Link href="/#model" className="hidden text-[#F5A000] underline-offset-4 hover:underline sm:inline">
            도움 방식 보기
          </Link>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <Link href="/#home" className="flex min-w-0 items-center" aria-label="DiA home">
          <Image
            src="/images/dia-logo-official.png"
            alt="DiA AI Edu. Solution - Design Trends, Develop Values"
            width={1683}
            height={1014}
            priority
            className="h-11 w-auto sm:h-16"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="주요 섹션">
          {sectionNavItems.map((item) => (
            <Link
              key={item.href}
              href={toHomeAnchor(item.href)}
              className="text-sm font-semibold text-ink/65 transition hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={interviewForm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-bold text-ivory transition hover:bg-navy"
        >
          상담 문의
        </a>
      </div>
      <nav
        className="flex gap-2 overflow-x-auto border-t border-ink/10 bg-white px-5 py-1.5 sm:px-8 sm:py-2 lg:hidden"
        aria-label="모바일 섹션 이동"
      >
        {sectionNavItems.map((item) => (
          <Link
            key={item.href}
            href={toHomeAnchor(item.href)}
            className="shrink-0 rounded-full bg-ivory px-3 py-1.5 text-xs font-bold text-ink/70 transition hover:bg-[#F5A000]/10 hover:text-navy"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
