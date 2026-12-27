"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { agents, articles, homeContent } from "@/lib/content";
import { ArrowUpRight } from "./BrandMark";
import { CornerBrackets, Eyebrow, SectionHeading } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";
import { ParticleTerrain } from "./ParticleTerrain";
import { AgentVisual } from "./AgentVisual";
import { NewsCard } from "./NewsCard";
import { FAQAccordion } from "./FAQAccordion";
import { CTASection } from "./CTASection";

export function HomeView() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const featuredArticles = [...articles]
    .sort((a, b) => (b.addedOn ?? "").localeCompare(a.addedOn ?? ""))
    .slice(0, 6);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          HERO SECTION — Light Stone Monolith + 3D Particle Terrain
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="surface-stone relative overflow-hidden pt-12 sm:pt-16 lg:pt-20"
      >
        {/* Vertical Architectural Side Labels (Reference-inspired) */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-label absolute left-5 top-40 font-mono text-[10px] tracking-[0.22em] text-[#666666] uppercase select-none"
        >
          {homeContent.principles.items[0]}
        </span>
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-label absolute right-5 top-36 font-mono text-[10px] tracking-[0.22em] text-[#666666] uppercase select-none"
        >
          {homeContent.principles.items[1]}
        </span>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14">
          <div className="max-w-5xl mx-auto text-center">
            <div data-hero-item className="mb-6">
              <Eyebrow>{homeContent.hero.eyebrow}</Eyebrow>
            </div>

            {/* Monumental Hero Headline with inline sculptural tokens */}
            <h1
              data-hero-item
              className="font-display text-[46px] sm:text-[72px] lg:text-[96px] font-bold tracking-[-0.045em] leading-[0.98] text-[#111111] uppercase mb-7"
            >
              <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5">
                <span>Make</span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ff7b43,#181818_70%)] border border-black/20 shadow-inner"
                />
                <span>room</span>
              </span>
              <br />
              <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 mt-1">
                <span>for</span>
                <span className="text-[#ff6320]">what’s</span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-[#111111] text-[#ff6320]"
                >
                  <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8" />
                </span>
                <span className="text-[#ff6320]">next.</span>
              </span>
            </h1>

            <p
              data-hero-item
              className="text-base sm:text-lg text-[#454545] max-w-xl mx-auto leading-relaxed mb-8"
            >
              {homeContent.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-item
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8"
            >
              <MagneticButton href="/agents" variant="orange" size="lg">
                {homeContent.hero.primaryCta}
              </MagneticButton>
              <MagneticButton href="/solutions" variant="outline" size="lg">
                {homeContent.hero.secondaryCta}
              </MagneticButton>
            </div>

            <div
              data-hero-item
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/60 border border-black/10 text-xs text-[#4a4a4a]"
            >
              <span className="text-base text-[#ff6320]" aria-hidden="true">
                ✳
              </span>
              <span>
                {homeContent.hero.footnoteLead}{" "}
                <strong className="font-semibold text-[#111111]">
                  {homeContent.hero.footnoteSub}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* 3D Particle Terrain + Core Glass + Orbitals */}
        <ParticleTerrain />
      </section>

      {/* Principle Strip */}
      <div className="bg-[#111111] text-[#f2f2f2] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#888888]">
            {homeContent.principles.label}
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-7 font-display text-xs sm:text-sm font-medium">
            {homeContent.principles.items.map((item, idx) => (
              <React.Fragment key={item}>
                <span>{item}</span>
                {idx < homeContent.principles.items.length - 1 && (
                  <span className="text-[#ff6320]" aria-hidden="true">
                    ✳
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          01 / THE WORK BEHIND THE WORK — Dark Carbon Grid Bento (Reference "WHO WE ARE")
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label={homeContent.painPoints.heading.label}
            title={homeContent.painPoints.heading.title}
            accent={homeContent.painPoints.heading.accent}
            description={homeContent.painPoints.heading.description}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {homeContent.painPoints.items.map((item, idx) => (
              <article
                key={item.title}
                data-stagger-item
                className="group relative rounded-none border border-white/15 bg-[#151515]/90 p-7 sm:p-9 flex flex-col justify-between min-h-[270px] hover:border-[#ff6320]/70 transition-colors duration-300"
              >
                <CornerBrackets dark />
                <div className="flex items-center justify-between mb-12">
                  <span className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-lg text-[#ff6320] group-hover:bg-[#ff6320] group-hover:text-[#111111] group-hover:border-[#ff6320] transition-all duration-300">
                    {item.icon}
                  </span>
                  <span className="font-mono text-[11px] text-[#666666]">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9b9b9b]">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          02 / CHOOSE YOUR STARTING POINT — Light Stone Asymmetric Bento
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label={homeContent.startingPoints.heading.label}
            title={homeContent.startingPoints.heading.title}
            accent={homeContent.startingPoints.heading.accent}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* 01 Custom AI Development — Dark Carbon Feature Monolith */}
            <article
              data-stagger-item
              className="lg:col-span-7 relative rounded-2xl bg-[#111111] text-[#f2f2f2] p-8 sm:p-11 overflow-hidden flex flex-col justify-between min-h-[420px] border border-black/20 group"
            >
              {/* Orbiting Wireframe Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-16 w-80 h-80 opacity-20 group-hover:opacity-35 transition-opacity duration-500"
              >
                <div className="absolute inset-0 rounded-full border border-[#ff6320] rotate-12 scale-100" />
                <div className="absolute inset-6 rounded-full border border-white/60 -rotate-45" />
                <div className="absolute inset-12 rounded-full border border-[#ff6320]/70 rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center text-6xl text-[#ff6320]">
                  ✳
                </span>
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-10">
                  <span className="font-mono text-xs text-[#888888]">
                    {homeContent.startingPoints.custom.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#ff6320] text-[#111111] font-semibold">
                    {homeContent.startingPoints.custom.pill}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-md mb-4">
                  {homeContent.startingPoints.custom.title}
                </h3>
                <p className="text-sm text-[#a6a6a6] max-w-md leading-relaxed mb-6">
                  {homeContent.startingPoints.custom.text}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {homeContent.startingPoints.custom.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 rounded-full border border-white/15 text-[#cfcfcf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <MagneticButton href="/solutions" variant="orange" size="md">
                  {homeContent.startingPoints.custom.cta}
                </MagneticButton>
              </div>
            </article>

            {/* 02 Ready-Built Agents — Crisp Stone/White Elevated Card */}
            <article
              data-stagger-item
              className="lg:col-span-5 relative rounded-2xl bg-[#efefef] text-[#111111] p-8 sm:p-11 flex flex-col justify-between min-h-[420px] border border-black/15"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-10">
                  <span className="font-mono text-xs text-[#666666]">
                    {homeContent.startingPoints.ready.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full border border-black/20 text-[#333333]">
                    {homeContent.startingPoints.ready.pill}
                  </span>
                </div>

                {/* Stacked Sculptural Icons */}
                <div
                  aria-hidden="true"
                  className="flex items-center pl-2 mb-7 select-none"
                >
                  <span className="w-14 h-14 rounded-xl bg-white border border-black/15 shadow-md flex items-center justify-center font-display text-2xl font-bold -rotate-6">
                    in
                  </span>
                  <span className="w-14 h-14 rounded-xl bg-[#ff6320] text-[#111111] border border-black/10 shadow-md flex items-center justify-center font-display text-2xl font-bold rotate-6 -ml-2 -mt-2">
                    ◎
                  </span>
                  <span className="w-14 h-14 rounded-xl bg-[#111111] text-[#ff6320] shadow-md flex items-center justify-center text-2xl rotate-12 -ml-2">
                    ✳
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.12] mb-4">
                  {homeContent.startingPoints.ready.title}
                </h3>
                <p className="text-sm text-[#4e4e4e] leading-relaxed mb-8">
                  {homeContent.startingPoints.ready.text}
                </p>
              </div>

              <div>
                <MagneticButton href="/agents" variant="dark" size="md">
                  {homeContent.startingPoints.ready.cta}
                </MagneticButton>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          03 / THE AGENT SPOTLIGHT — Dark Carbon
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label={homeContent.agentSpotlight.heading.label}
            title={homeContent.agentSpotlight.heading.title}
            accent={homeContent.agentSpotlight.heading.accent}
            description={homeContent.agentSpotlight.heading.description}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-6 gap-6"
          >
            {agents.map((agent, idx) => (
              <article
                key={agent.id}
                data-stagger-item
                className={`group rounded-2xl bg-[#171717] border border-white/12 overflow-hidden hover:border-[#ff6320]/70 transition-all duration-300 ${
                  idx < 3 ? "md:col-span-3 xl:col-span-2" : idx === 3 ? "md:col-span-3" : "md:col-span-6 xl:col-span-3"
                }`}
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
                <div className="p-7">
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
                    className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2f2f2] group-hover:text-[#ff6320] transition-colors"
                  >
                    <span>Explore agent</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <MagneticButton href="/agents" variant="outline-dark" size="md">
              {homeContent.agentSpotlight.bottomCta}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          04 / FOLLOW THE WORK — Light Stone Walkthrough
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow className="mb-5">{homeContent.walkthrough.label}</Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#111111] mb-5">
              {homeContent.walkthrough.title}
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                {homeContent.walkthrough.accent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed mb-7 max-w-md">
              {homeContent.walkthrough.text}
            </p>
            <MagneticButton href="/work" variant="dark" size="md">
              {homeContent.walkthrough.cta}
            </MagneticButton>
            <p className="mt-5 font-mono text-[11px] text-[#666666]">
              {homeContent.walkthrough.finePrint}
            </p>
          </div>

          <div
            data-reveal
            className="lg:col-span-7 relative rounded-2xl bg-[#111111] text-[#f2f2f2] p-7 sm:p-10 shadow-[14px_16px_0_rgba(255,99,32,0.85)] border border-black/15"
          >
            <div className="divide-y divide-white/12">
              {homeContent.walkthrough.steps.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-5 py-6 first:pt-0"
                >
                  <span className="font-mono text-xs text-[#ff6320] pt-1">
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a2a2a2] leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                  <span aria-hidden="true" className="text-[#666666] text-lg">
                    ↓
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-5 border-t border-white/12 flex items-center gap-2.5 font-mono text-xs text-[#ff6320]">
              <span>✓</span>
              <span>{homeContent.walkthrough.result}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          05 / FROM IDEA TO DELIVERY — Dark Carbon 4-Column Architectural Grid
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label={homeContent.delivery.heading.label}
            title={homeContent.delivery.heading.title}
            accent={homeContent.delivery.heading.accent}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {homeContent.delivery.steps.map((step) => (
              <div
                key={step.num}
                data-stagger-item
                className="relative border-t border-white/20 pt-6 group"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[9px] left-0 font-mono text-xs text-[#ff6320]"
                >
                  +
                </span>
                <span className="font-mono text-xs text-[#ff6320] block mb-5">
                  {step.num}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-2.5 group-hover:text-[#ff6320] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-[#9c9c9c] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          06 / PEOPLE STAY IN CONTROL — Light Stone Decision Boundary Diagram
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div
            data-reveal
            className="lg:col-span-6 rounded-2xl bg-[#111111] text-[#f2f2f2] p-7 sm:p-10 text-center border border-black/15 relative"
          >
            <CornerBrackets dark />
            <div className="inline-block px-5 py-3 rounded-lg bg-[#ff6320] text-[#111111] font-display text-sm font-semibold">
              {homeContent.controls.diagram.start}
            </div>
            <div className="w-px h-8 border-l border-dashed border-[#ff6320]/70 mx-auto" />
            <div className="rounded-xl border border-white/20 bg-[#1a1a1a] px-6 py-5 text-sm sm:text-base font-medium leading-snug max-w-sm mx-auto">
              {homeContent.controls.diagram.question}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-7">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
                <small className="block font-mono text-[10px] tracking-[0.16em] text-[#ff6320] mb-2">
                  {homeContent.controls.diagram.yesLabel}
                </small>
                <b className="font-display text-xs sm:text-sm font-medium text-[#f2f2f2]">
                  {homeContent.controls.diagram.yesAction}
                </b>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
                <small className="block font-mono text-[10px] tracking-[0.16em] text-[#ff6320] mb-2">
                  {homeContent.controls.diagram.noLabel}
                </small>
                <b className="font-display text-xs sm:text-sm font-medium text-[#f2f2f2]">
                  {homeContent.controls.diagram.noAction}
                </b>
              </div>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6 lg:pl-6">
            <Eyebrow className="mb-5">{homeContent.controls.label}</Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#111111] mb-5">
              {homeContent.controls.title}
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                {homeContent.controls.accent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed mb-8 max-w-md">
              {homeContent.controls.text}
            </p>
            <MagneticButton href="/solutions#boundaries" variant="dark" size="md">
              {homeContent.controls.cta}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          07 / AI NEWS & UPDATES — Dark Carbon Editorial Grid
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label={homeContent.updatesPreview.heading.label}
            title={homeContent.updatesPreview.heading.title}
            accent={homeContent.updatesPreview.heading.accent}
            description={homeContent.updatesPreview.heading.description}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featuredArticles.map((article, idx) => (
              <NewsCard
                key={article.slug}
                article={article}
                index={idx}
                dark
              />
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-8">
            <p className="font-mono text-[11px] text-[#808080]">
              {homeContent.updatesPreview.note}
            </p>
            <MagneticButton href="/updates" variant="orange" size="md">
              {homeContent.updatesPreview.cta}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          08 / MAKEASY AI — Light Stone Agency Statement
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-stone py-20 md:py-24 border-b border-black/10">
        <div
          data-reveal
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div className="hidden md:flex md:col-span-3 justify-center">
            <span
              aria-hidden="true"
              data-parallax
              className="text-[120px] leading-none text-[#ff6320] select-none"
            >
              ✳
            </span>
          </div>
          <div className="md:col-span-9">
            <Eyebrow className="mb-4">{homeContent.aboutTeaser.label}</Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-[#111111] mb-5">
              {homeContent.aboutTeaser.title}
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                {homeContent.aboutTeaser.accent}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#494949] max-w-2xl leading-relaxed mb-7">
              {homeContent.aboutTeaser.text}
            </p>
            <MagneticButton href="/about" variant="dark" size="md">
              {homeContent.aboutTeaser.cta}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          09 / A FEW USEFUL ANSWERS — Dark Carbon FAQ Accordion
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="surface-carbon py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow dark className="mb-5">
              {homeContent.faqs.heading.label}
            </Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#f2f2f2]">
              {homeContent.faqs.heading.title}
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                {homeContent.faqs.heading.accent}
              </span>
            </h2>
          </div>

          <div data-reveal className="lg:col-span-7">
            <FAQAccordion items={homeContent.faqs.items} dark />
          </div>
        </div>
      </section>

      {/* Final Light Stone CTA Band */}
      <CTASection />
    </>
  );
}
