"use client";

import React, { useState } from "react";
import Link from "next/link";
import { agents } from "@/lib/content";
import { ArrowUpRight } from "./BrandMark";
import { PageIntro, SectionHeading } from "./GridMarkers";
import { AgentVisual } from "./AgentVisual";
import { MagneticButton } from "./MagneticButton";
import { CTASection } from "./CTASection";

export function AgentsView() {
  const [filter, setFilter] = useState<"all" | "social" | "sales" | "support" | "voice" | "custom">("all");
  const [search, setSearch] = useState("");

  const list =
    filter === "custom"
      ? []
      : agents.filter(
          (a) =>
            (filter === "all" || a.category === filter) &&
            (a.name + " " + a.channel)
              .toLowerCase()
              .includes(search.toLowerCase())
        );

  return (
    <>
      <PageIntro
        label="OUR AI AGENTS / THE CATALOGUE"
        title="Meet the agents."
        accent="Find your starting point."
        description="Explore agents already built by our team. Open a dedicated agent page to discuss its fit, setup and deployment details."
      />

      {/* Catalogue Toolbar & Grid — Dark Carbon */}
      <section className="surface-carbon py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <div
              role="group"
              aria-label="Filter agents"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  ["all", "All agents"],
                  ["social", "Social agents"],
                  ["sales", "Sales agents"],
                  ["support", "Support agents"],
                  ["voice", "Voice agents"],
                  ["custom", "Custom build"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    filter === id
                      ? "bg-[#ff6320] text-[#111111] border-[#ff6320] font-semibold"
                      : "bg-white/[0.03] text-[#bdbdbd] border-white/15 hover:border-white/35"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="relative block min-w-[260px]">
              <span className="sr-only">Search agents</span>
              <input
                type="search"
                placeholder="Search agents…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full bg-[#191919] border border-white/15 pl-5 pr-11 py-2.5 text-sm text-[#f2f2f2] placeholder:text-[#737373] focus:border-[#ff6320]"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#ff6320]"
              >
                ⌕
              </span>
            </label>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {list.map((agent, idx) => (
              <article
                key={agent.id}
                data-stagger-item
                className="group rounded-2xl bg-[#171717] border border-white/12 overflow-hidden hover:border-[#ff6320]/70 transition-all duration-300 flex flex-col"
              >
                <Link
                  href={`/agents/${agent.id}`}
                  aria-label={`Explore ${agent.name}`}
                  className="block"
                >
                  <AgentVisual
                    id={agent.id}
                    mark={agent.mark}
                    channel={agent.channel}
                    index={idx}
                  />
                </Link>
                <div className="p-7 flex flex-col flex-1">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#9b9b9b] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
                    TEAM-BUILT / PREVIEW LISTING
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-2.5">
                    {agent.name}
                  </h3>
                  <p className="text-sm text-[#9e9e9e] leading-relaxed mb-6">
                    {agent.description}
                  </p>
                  <Link
                    href={`/agents/${agent.id}`}
                    className="mt-auto inline-flex items-center justify-between w-full pt-4 border-t border-white/10 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2f2f2] group-hover:text-[#ff6320] transition-colors"
                  >
                    <span>Explore agent</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}

            {!search && (
              <article
                data-stagger-item
                className={`group rounded-2xl bg-[#1f1f1f] border border-white/15 p-8 flex flex-col items-start min-h-[380px] hover:border-[#ff6320]/70 transition-colors ${
                  list.length > 0 && list.length % 3 === 0
                    ? "lg:col-span-full lg:min-h-0"
                    : list.length % 3 === 1
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                <span className="text-6xl leading-none text-[#ff6320] mb-10">
                  ✳
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9c9c9c] mb-3">
                  CUSTOM DEVELOPMENT
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-3">
                  A different requirement?
                </h3>
                <p className="text-sm text-[#9e9e9e] leading-relaxed mb-8">
                  Tell us about the process you want to improve. We’ll explore
                  what needs to be built around it.
                </p>
                <Link
                  href="/solutions"
                  className="mt-auto inline-flex items-center justify-between w-full pt-4 border-t border-white/10 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2f2f2] group-hover:text-[#ff6320] transition-colors"
                >
                  <span>Explore custom solutions</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            )}
          </div>

          {search && !list.length && (
            <div className="mt-6 rounded-2xl border border-dashed border-white/25 bg-[#171717] p-12 text-center space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#f2f2f2]">
                No agents match “{search}”.
              </h3>
              <p className="text-sm text-[#9c9c9c]">
                Try LinkedIn, Instagram, Leads, Support or Voice, or talk to us about a custom
                requirement.
              </p>
              <MagneticButton
                variant="outline-dark"
                showArrow={false}
                onClick={() => setSearch("")}
              >
                Clear search
              </MagneticButton>
            </div>
          )}

          <p className="mt-10 pt-6 border-t border-white/10 font-mono text-[11px] text-[#7a7a7a]">
            Preview catalogue. Product names were supplied by the team. Detailed
            specifications, pricing, purchase terms and live deployment
            availability are pending confirmation.
          </p>
        </div>
      </section>

      {/* Before Choosing — Light Stone */}
      <section className="surface-stone py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="BEFORE CHOOSING"
            title="The right fit matters"
            accent="more than the label."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              [
                "The job",
                "What should the agent help with? Bring examples of the actual work, rather than a wish list of tools.",
              ],
              [
                "The environment",
                "Which accounts, information and integrations will it need? Confirm the permissions and prerequisites.",
              ],
              [
                "The relationship",
                "Agree on setup, licensing, support and how changes will be handled before proceeding.",
              ],
            ].map(([title, text], idx) => (
              <article
                key={title}
                data-stagger-item
                className="rounded-2xl bg-[#efefef] border border-black/15 p-8"
              >
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-3">
                  {title}
                </h3>
                <p className="text-sm text-[#4d4d4d] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to see whether an agent fits?"
        text="Tell us which agent interests you and what you want it to achieve."
      />
    </>
  );
}
