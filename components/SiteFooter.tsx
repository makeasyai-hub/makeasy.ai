"use client";

import React from "react";
import Link from "next/link";
import { businessInfo } from "@/lib/content";
import { ArrowUpRight, BrandLogo } from "./BrandMark";
import { useCookieConsent } from "./CookieConsentProvider";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Solutions", href: "/solutions" },
      { label: "Agents", href: "/agents" },
      { label: "Work", href: "/work" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "AI Updates", href: "/updates" },
      { label: "Trust & Security", href: "/trust" },
    ],
  },
];

export function SiteFooter() {
  const { reopenBanner } = useCookieConsent();

  return (
    <footer className="surface-carbon relative border-t border-white/10 pt-16 md:pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Left Column: Brand, Email & Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <BrandLogo light large />
              <p className="mt-7 font-display text-lg sm:text-xl uppercase tracking-[-0.01em] text-[#e5e5e5] max-w-md leading-snug">
                Useful AI. Built around you.
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#9c9c9c] max-w-sm leading-relaxed">
                Ready-built AI agents. Custom solutions. One team to bring your
                next idea to life.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href={`mailto:${businessInfo.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 font-mono text-[#e5e5e5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
              >
                {businessInfo.email}
              </a>
              <a
                href={businessInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MakeasyAI on LinkedIn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 font-mono uppercase tracking-[0.12em] text-[#e5e5e5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={businessInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MakeasyAI on Instagram"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 font-mono uppercase tracking-[0.12em] text-[#e5e5e5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: 4 Structured Columns (Company, Services, Resources, Legal) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pl-8">
            {footerColumns.map((col) => (
              <div key={col.title} className="space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320]">
                  {col.title}
                </div>
                <ul className="space-y-2.5 border-t border-white/12 pt-4">
                  {col.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-[#b8b8b8] hover:text-[#f2f2f2] transition-colors"
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#ff6320] transition-all"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Legal Column */}
            <div className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320]">
                Legal
              </div>
              <ul className="space-y-2.5 border-t border-white/12 pt-4">
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-[#b8b8b8] hover:text-[#f2f2f2] transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-[#b8b8b8] hover:text-[#f2f2f2] transition-colors"
                  >
                    Terms
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookies"
                    className="text-sm text-[#b8b8b8] hover:text-[#f2f2f2] transition-colors"
                  >
                    Cookies
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={reopenBanner}
                    className="text-left text-sm text-[#b8b8b8] hover:text-[#ff6320] transition-colors cursor-pointer"
                  >
                    Cookie settings
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Crosshair Rule & Copyright */}
        <div className="relative border-t border-white/15 pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#8a8a8a]">
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-[9px] left-0 text-white/30 text-xs select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-[9px] right-0 text-white/30 text-xs select-none"
          >
            +
          </span>

          <span>© 2026 {businessInfo.legalName}. All rights reserved.</span>

          <span className="text-[#6d6d6d]">{businessInfo.legalName}</span>
        </div>
      </div>
    </footer>
  );
}
