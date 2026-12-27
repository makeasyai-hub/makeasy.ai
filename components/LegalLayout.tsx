import React from "react";
import Link from "next/link";
import { Eyebrow } from "./GridMarkers";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Paragraphs shown after the bullets. */
  closing?: string[];
};

export function LegalLayout({
  eyebrow,
  title,
  summary,
  lastUpdated,
  sections,
  footerAction,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
  footerAction?: React.ReactNode;
}) {
  return (
    <>
      {/* Header Band — Light Stone */}
      <section className="surface-stone border-b border-black/10 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.04] text-[#111111] mb-5">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#454545] leading-relaxed mb-6">
              {summary}
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/75 border border-black/15 font-mono text-[11px] uppercase tracking-[0.12em] text-[#2b2b2b]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Plain Readable Document + Desktop Sticky Table of Contents */}
      <section className="bg-[#f5f5f3] text-[#141414] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Desktop Table of Contents */}
          <aside
            aria-label="Table of contents"
            className="hidden lg:block lg:col-span-4 sticky top-28"
          >
            <div className="rounded-2xl bg-white border border-black/10 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#666666] mb-4">
                ON THIS PAGE
              </div>
              <nav className="space-y-1.5">
                {sections.map((section, idx) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-baseline gap-3 py-1.5 text-sm text-[#3c3c3c] hover:text-[#ff6320] transition-colors"
                  >
                    <span className="font-mono text-[10px] text-[#ff6320] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-snug">{section.heading}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#555555]">
                <Link href="/privacy" className="hover:text-[#ff6320]">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-[#ff6320]">
                  Terms
                </Link>
                <Link href="/cookies" className="hover:text-[#ff6320]">
                  Cookies
                </Link>
                <Link href="/trust" className="hover:text-[#ff6320]">
                  Trust
                </Link>
              </div>
            </div>
          </aside>

          {/* Mobile Compact Table of Contents */}
          <div className="lg:hidden rounded-xl bg-white border border-black/10 p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#666666] mb-3">
              CONTENTS
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex items-baseline gap-2 text-[#2c2c2c] hover:text-[#ff6320]"
                  >
                    <span className="font-mono text-[10px] text-[#ff6320]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Readable Document Body */}
          <article className="lg:col-span-8 max-w-3xl space-y-11">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 pb-9 border-b border-black/10 last:border-b-0 last:pb-0"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ff6320] mb-2">
                  Section {String(idx + 1).padStart(2, "0")}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111111] mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] sm:text-base leading-[1.75] text-[#2e2e2e]"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-1 pl-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#2e2e2e]"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#ff6320] font-bold mt-0.5"
                          >
                            •
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.closing?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] sm:text-base leading-[1.75] text-[#2e2e2e]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            {footerAction && <div className="pt-2">{footerAction}</div>}
          </article>
        </div>
      </section>
    </>
  );
}
