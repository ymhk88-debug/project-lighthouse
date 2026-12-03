import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseDisclaimer, publishedCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "공동상속인 사이 기여분·특별수익이 다투어진 상속재산분할",
  description:
    "공동상속인 사이에서 기여분과 특별수익이 다투어진 상속재산분할 사건입니다.",
  robots: { index: false, follow: false },
};

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-[#816432]">{label}</p>
      <span aria-hidden="true" className="mt-3 block h-0.5 w-8 bg-accent" />
      <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-primary md:text-2xl">
        {title}
      </h2>
    </div>
  );
}

export default function InheritanceDivisionCasePage() {
  const caseItem = publishedCases.find(
    (item) => item.slug === "inheritance-division-2026-01",
  );
  if (!caseItem) notFound();

  return (
    <div className="bg-background">
      <section className="bg-primary">
        <div className="mx-auto w-full max-w-[1160px] px-6 py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-accent">CASES</p>
          <span aria-hidden="true" className="mt-4 block h-0.5 w-10 bg-accent" />
          <p className="mt-5 text-sm font-semibold text-background/85">{caseItem.category}</p>
          <h1 className="mt-4 max-w-[900px] font-serif text-3xl font-semibold leading-tight text-background break-keep [overflow-wrap:anywhere] sm:text-4xl md:text-5xl">
            {caseItem.title}
          </h1>
          <p className="mt-6 text-sm font-medium text-background/80 md:text-base">
            {caseItem.year} · {caseItem.stage}
          </p>
        </div>
      </section>

      <article className="mx-auto w-full max-w-[760px] px-6 py-14 md:py-20">
        <aside aria-label="해결사례 면책 안내" className="rounded-lg border border-border bg-white px-6 py-6 text-base leading-8 text-foreground">
          {caseDisclaimer}
        </aside>

        <section className="mt-12">
          <SectionHeading label="SITUATION" title="상황 요약" />
          <p className="mt-5 text-base leading-8 text-foreground">{caseItem.situation}</p>
        </section>

        <section className="mt-12">
          <SectionHeading label="ISSUES" title="쟁점" />
          <p className="mt-5 text-base leading-8 text-foreground">주된 쟁점은 다음이었습니다.</p>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-8 text-foreground marker:text-[#816432]">
            {caseItem.issues.map((issue) => (
              <li key={issue} className="pl-1">{issue}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <SectionHeading label="RESPONSE" title="사무소 대응" />
          <p className="mt-5 text-base leading-8 text-foreground">{caseItem.officeResponse}</p>
        </section>

        <section className="mt-12">
          <SectionHeading label="RESULT" title="결과" />
          {caseItem.results.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-8 text-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-12">
          <SectionHeading label="NOTES" title="참고 사항" />
          {caseItem.notes.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-8 text-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <nav aria-label="관련 페이지" className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
          <Link href="/practice/inheritance-family" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-[#816432] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816432]">
            상속·가사 안내 보기
          </Link>
          <Link href="/cases" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-[#816432] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816432]">
            목록으로 돌아가기
          </Link>
          <Link href="/consultation" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-[#816432] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816432]">
            상담 안내
          </Link>
        </nav>

        <aside aria-label="해결사례 하단 면책 안내" className="mt-12 border-t border-border pt-8 text-base leading-8 text-foreground">
          <p>{caseDisclaimer}</p>
          <p className="mt-4 font-semibold text-primary">광고책임변호사 유민환</p>
        </aside>
      </article>

      <section className="px-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-[1160px] rounded-lg bg-primary px-6 py-12 text-background md:border md:border-accent/30 md:px-10">
          <h2 className="font-serif text-2xl font-semibold leading-tight break-keep [overflow-wrap:anywhere] md:text-3xl">
            글만으로 정리되지 않는 부분은 상담에서 함께 확인합니다
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-background/85 md:text-[17px]">
            이 글은 이미 끝난 한 사건의 기록입니다. 상담에서는 현재의 자료와 사실관계를 함께 정리합니다.
          </p>
          <Link
            href="/consultation"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-md bg-background px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-h-12 md:text-base"
          >
            상담 안내 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
