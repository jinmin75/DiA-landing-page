import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { interviewForm, sessionPages } from "@/data/site";

type SessionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return sessionPages.map((session) => ({ slug: session.slug }));
}

export async function generateMetadata({ params }: SessionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const session = sessionPages.find((item) => item.slug === slug);

  if (!session) {
    return { title: "DiA 교육" };
  }

  return {
    title: `${session.title} | DiA`,
    description: session.summary,
  };
}

export default async function SessionDetailPage({ params }: SessionPageProps) {
  const { slug } = await params;
  const session = sessionPages.find((item) => item.slug === slug);

  if (!session) {
    notFound();
  }

  const otherSessions = sessionPages.filter((item) => item.slug !== session.slug);

  return (
    <>
      <Header />
      <main className="bg-ivory text-ink">
        <section className="bg-ink px-5 py-16 text-ivory sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <Link href="/#sessions" className="text-sm font-bold text-teal transition hover:text-ivory">
              분야별 교육으로 돌아가기
            </Link>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-teal">{session.label}</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              {session.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist/75">{session.summary}</p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[18rem_1fr]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
                <p className="px-3 py-2 text-sm font-bold uppercase tracking-[0.16em] text-teal">다른 교육 보기</p>
                <nav className="mt-2 grid gap-1" aria-label="상세 교육 이동">
                  <Link
                    href={`/sessions/${session.slug}`}
                    className="rounded-md bg-navy px-3 py-3 text-sm font-bold text-ivory"
                  >
                    {session.title}
                  </Link>
                  {otherSessions.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/sessions/${item.slug}`}
                      className="rounded-md px-3 py-3 text-sm font-semibold text-ink/65 transition hover:bg-ivory hover:text-navy"
                    >
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="grid gap-6">
              <section className="rounded-lg bg-white p-6 shadow-soft sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">대상</p>
                <h2 className="mt-3 text-3xl font-bold text-navy">이 교육이 맞는 대상</h2>
                <p className="mt-4 leading-8 text-ink/70">{session.audience}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {session.recommendedFor.map((item) => (
                    <div key={item} className="rounded-md bg-ivory px-4 py-4 text-sm font-semibold leading-6 text-ink/70">
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-lg bg-white p-6 shadow-soft sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">진행 내용</p>
                <h2 className="mt-3 text-3xl font-bold text-navy">무엇을 배우나요</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {session.modules.map((module, index) => (
                    <div key={module} className="rounded-md border border-ink/10 p-5">
                      <p className="font-display text-3xl font-bold text-teal">{String(index + 1).padStart(2, "0")}</p>
                      <p className="mt-3 text-lg font-bold text-navy">{module}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-lg bg-navy p-6 text-ivory shadow-soft sm:p-8">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">남는 자료</p>
                  <h2 className="mt-3 text-3xl font-bold">교육 후 받는 것</h2>
                  <p className="mt-5 leading-8 text-mist/75">{session.deliverables}</p>
                  <div className="mt-6 grid gap-3">
                    {session.outcomes.map((outcome) => (
                      <div key={outcome} className="rounded-md bg-white/[0.08] px-4 py-3 text-sm font-semibold text-mist/80">
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-6 shadow-soft sm:p-8">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">진행 방식</p>
                  <h2 className="mt-3 text-3xl font-bold text-navy">운영 방식</h2>
                  <p className="mt-5 leading-8 text-ink/70">{session.format}</p>
                  <a
                    href={interviewForm.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-ivory transition hover:bg-navy"
                  >
                    이 교육 문의하기
                  </a>
                </div>
              </section>
            </div>
          </div>
        </section>
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}