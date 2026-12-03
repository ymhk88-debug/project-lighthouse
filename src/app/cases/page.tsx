import type { Metadata } from "next";
import Link from "next/link";
import { CasesFilter } from "@/components/CasesFilter";
import { caseDisclaimer } from "@/lib/cases";

export const metadata: Metadata = {
  title: "해결사례",
  description:
    "실제로 수행한 사건의 경과를, 의뢰인이 특정되지 않도록 정리한 글입니다.",
  robots: { index: false, follow: false },
};

export default function CasesPage() {
  return (
    <div className="bg-background">
      <section className="bg-primary">
        <div className="mx-auto w-full max-w-[1160px] px-6 py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-accent">CASES</p>
          <span aria-hidden="true" className="mt-4 block h-0.5 w-10 bg-accent" />
          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight text-background break-keep [overflow-wrap:anywhere] sm:text-4xl md:text-6xl">
            해결사례
          </h1>
          <p className="mt-6 max-w-[760px] text-base leading-8 text-background/85 md:text-lg md:leading-9">
            실제로 수행한 사건의 경과를, 의뢰인이 특정되지 않도록 정리한 글입니다.
            <span className="block">
              결과는 사건마다 다르며, 여기에 적힌 결과가 다른 사건에서도 나온다고 보장하지 않습니다.
            </span>
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1160px] px-6 py-14 md:py-20" aria-label="해결사례 목록">
        <CasesFilter />
      </section>

      <section className="mx-auto w-full max-w-[1160px] px-6 pb-12 md:pb-16">
        <div className="border-t border-border pt-8 text-sm leading-7 text-[#625B52] md:text-base md:leading-8">
          <p>{caseDisclaimer}</p>
          <p className="mt-4 font-semibold text-primary">광고책임변호사 유민환</p>
        </div>
      </section>

      <section className="px-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-[1160px] rounded-lg bg-primary px-6 py-12 text-background md:border md:border-accent/30 md:px-10">
          <h2 className="font-serif text-2xl font-semibold leading-tight break-keep [overflow-wrap:anywhere] md:text-3xl">
            다른 사건의 결과는 자료와 사정에 따라 달라집니다
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-background/85 md:text-[17px]">
            해결사례는 이미 끝난 한 사건의 경과를 사실대로 남긴 기록입니다. 상담에서는 현재 가지고 계신 자료와 절차를 함께 살펴봅니다.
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
