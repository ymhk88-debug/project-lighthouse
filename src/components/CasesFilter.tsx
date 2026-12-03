"use client";

import Link from "next/link";
import { useState } from "react";
import { caseCategories, publishedCases, type CaseCategory } from "@/lib/cases";

type ActiveFilter = "전체" | CaseCategory;

const filters: readonly ActiveFilter[] = ["전체", ...caseCategories];

export function CasesFilter() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("전체");
  const visibleCases =
    activeFilter === "전체"
      ? publishedCases
      : publishedCases.filter((item) => item.category === activeFilter);

  return (
    <>
      <div role="group" aria-label="해결사례 분야 선택" className="flex flex-wrap gap-2 sm:gap-3">
        {filters.map((filter) => {
          const selected = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex min-h-11 items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816432] ${selected ? "border-accent bg-accent text-primary" : "border-border bg-white text-primary hover:border-[#816432]"}`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" aria-relevant="additions text" className="mt-8">
        {visibleCases.length > 0 ? (
          <div className="flex flex-col items-start gap-5">
            {visibleCases.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}`}
                className="group flex w-full min-w-0 max-w-[720px] flex-col rounded-lg border border-border border-t-2 border-t-accent bg-white p-6 motion-safe:transition-[translate,border-color] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-reduce:transform-none hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#816432] sm:p-8"
              >
                <span className="w-fit rounded border border-[#816432]/60 px-3 py-1 text-xs font-semibold text-[#816432]">
                  {item.category}
                </span>
                <h2 className="mt-5 font-serif text-xl font-semibold leading-snug text-primary break-keep [overflow-wrap:anywhere] sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm font-medium text-[#625B52]">
                  {item.year} · {item.stage}
                </p>
                <p className="mt-5 text-sm leading-7 text-[#625B52] sm:text-base sm:leading-8">
                  {item.summary}
                </p>
                <span className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[#816432] group-hover:underline">
                  자세히 보기
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-base leading-8 text-[#625B52]">
            이 분야에 현재 공개된 해결사례가 없습니다.
          </p>
        )}
      </div>
    </>
  );
}
