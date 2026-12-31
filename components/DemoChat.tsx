"use client";

import React, { useEffect, useRef, useState } from "react";
import { TIME_FIELD, TRAP_FIELD } from "@/lib/security/bot-guard";
import { BotTrap, trapValue } from "./BotTrap";
import { SectionHeading } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";

type PulseResult = {
  hook: string;
  post: string;
  hashtags: string;
  image_idea: string;
  error?: string;
};

type SparkResult = {
  slides: { title: string; text: string }[];
  caption: string;
  hashtags: string;
  reel_idea: string;
  error?: string;
};

type DemoResult = PulseResult | SparkResult;

function isPulse(r: DemoResult): r is PulseResult {
  return "post" in r;
}

export function DemoChat({ agentId }: { agentId: string }) {
  const agent = agentId === "linkedin" ? "pulse" : "spark";
  const [step, setStep] = useState<"form" | "loading" | "result" | "error">(
    "form"
  );
  const [topic, setTopic] = useState("");
  const [company, setCompany] = useState("");
  const [tone, setTone] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<DemoResult | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const sending = useRef(false);
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function run(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const trap = trapValue(e.currentTarget);
    sending.current = true;
    setStep("loading");

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent,
          email,
          company: company || undefined,
          topic,
          tone: tone || undefined,
          page: "agents/" + agentId,
          [TRAP_FIELD]: trap,
          [TIME_FIELD]: Date.now() - shownAt.current,
        }),
        signal: AbortSignal.timeout(70000),
      });
      const data = await res.json();
      if (data.ok && data.result && !data.result.error) {
        setResult(data.result);
        setRemaining(data.remaining_today ?? null);
        setStep("result");
      } else if (data.ok && data.result?.error) {
        setErrorMsg(data.result.error);
        setStep("error");
      } else {
        setErrorMsg(
          data.message || "Something went wrong. Please try again."
        );
        setStep("error");
      }
    } catch {
      setErrorMsg(
        "Could not reach the demo service. Please check your connection and try again."
      );
      setStep("error");
    } finally {
      sending.current = false;
    }
  }

  if (step === "result" && result) {
    const isPulseResult = isPulse(result);
    return (
      <section
        id="live-demo"
        className="surface-carbon py-20 md:py-28 border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="LIVE DEMO RESULT"
            title={
              isPulseResult
                ? "Your LinkedIn sample."
                : "Your Instagram sample."
            }
            accent="Ready to review."
          />

          {remaining !== null && (
            <p className="inline-block mb-6 px-4 py-2 rounded-lg bg-[#ff6320]/15 border border-[#ff6320]/30 font-mono text-xs text-[#ff8b59]">
              {remaining <= 0
                ? "You have used both free demo samples for today. Book a call to see more."
                : remaining === 1
                ? "1 free demo remaining today."
                : `You have ${remaining} free demo samples remaining today.`}
            </p>
          )}

          <div className="max-w-4xl space-y-5">
            {isPulseResult ? (
              <>
                <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-2.5">
                    HOOK LINE
                  </span>
                  <p className="font-display text-lg sm:text-xl font-medium text-[#f2f2f2] leading-snug">
                    {result.hook}
                  </p>
                </article>
                <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-3">
                    LINKEDIN POST
                  </span>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#d4d4d4]">
                    {result.post}
                  </pre>
                </article>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-2.5">
                      HASHTAGS
                    </span>
                    <p className="text-sm text-[#c4c4c4]">{result.hashtags}</p>
                  </article>
                  <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-2.5">
                      IMAGE IDEA
                    </span>
                    <p className="text-sm text-[#c4c4c4]">
                      {result.image_idea}
                    </p>
                  </article>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {(result as SparkResult).slides?.map((s, i) => (
                    <article
                      key={i}
                      className="rounded-xl bg-[#191919] border border-white/12 p-4 pt-9 relative"
                    >
                      <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.15em] text-[#ff6320]">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-sm font-semibold text-[#f2f2f2] mb-2">
                        {s.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#a8a8a8]">
                        {s.text}
                      </p>
                    </article>
                  ))}
                </div>
                <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-3">
                    CAPTION
                  </span>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#d4d4d4]">
                    {(result as SparkResult).caption}
                  </pre>
                </article>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-2.5">
                      HASHTAGS
                    </span>
                    <p className="text-sm text-[#c4c4c4]">
                      {(result as SparkResult).hashtags}
                    </p>
                  </article>
                  <article className="rounded-xl bg-[#191919] border border-white/12 p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-2.5">
                      REEL IDEA
                    </span>
                    <p className="text-sm text-[#c4c4c4]">
                      {(result as SparkResult).reel_idea}
                    </p>
                  </article>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <MagneticButton
              variant="outline-dark"
              showArrow={false}
              onClick={() => {
                setResult(null);
                setStep("form");
              }}
            >
              Try another topic
            </MagneticButton>
            <MagneticButton
              href={
                "/contact?interest=" +
                encodeURIComponent(
                  agentId === "linkedin" ? "Make Pulse" : "Make Spark"
                )
              }
              variant="orange"
            >
              Book a full demo
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="live-demo"
      className="surface-carbon py-20 md:py-28 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          dark
          label="LIVE DEMO"
          title={
            agentId === "linkedin"
              ? "Try the LinkedIn agent."
              : "Try the Instagram agent."
          }
          accent="See a real sample."
        />

        <div className="max-w-2xl rounded-2xl bg-[#181818] border border-white/12 p-6 sm:p-9">
          {step === "error" && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 mb-6 p-4 rounded-xl bg-red-950/60 border border-red-400/30 text-sm text-red-200"
            >
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => setStep("form")}
                className="px-3 py-1 rounded-md border border-red-300/40 text-xs hover:bg-red-900/40 cursor-pointer"
              >
                Try again
              </button>
            </div>
          )}

          <form
            data-clarity-mask="true"
            onSubmit={run}
            aria-busy={step === "loading"}
            className="relative space-y-5"
          >
            <BotTrap />
            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                What should the post be about? *
              </span>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
                minLength={3}
                maxLength={300}
                disabled={step === "loading"}
                placeholder={
                  agentId === "linkedin"
                    ? "e.g. AI trends for financial services"
                    : "e.g. New product launch for a skincare brand"
                }
                className="w-full rounded-lg bg-[#101010] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] placeholder:text-[#666666] focus:border-[#ff6320]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                  Your business name (optional)
                </span>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  maxLength={100}
                  disabled={step === "loading"}
                  placeholder="e.g. Bright & Co."
                  className="w-full rounded-lg bg-[#101010] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] placeholder:text-[#666666] focus:border-[#ff6320]"
                />
              </label>

              <label className="block space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                  Tone
                </span>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  disabled={step === "loading"}
                  className="w-full rounded-lg bg-[#101010] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                >
                  <option value="">Confident &amp; friendly (default)</option>
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="educational">Educational</option>
                  <option value="inspirational">Inspirational</option>
                </select>
              </label>
            </div>

            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                Your email address *
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={step === "loading"}
                placeholder="you@company.com"
                className="w-full rounded-lg bg-[#101010] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] placeholder:text-[#666666] focus:border-[#ff6320]"
              />
            </label>

            <p className="text-xs text-[#888888] leading-relaxed">
              Your email manages demo limits (2 free samples per day). We may
              follow up if you would like to explore further.
            </p>

            <MagneticButton
              type="submit"
              disabled={step === "loading"}
              variant="orange"
              size="lg"
              showArrow={step !== "loading"}
            >
              {step === "loading"
                ? "Generating your sample..."
                : `Generate ${
                    agentId === "linkedin"
                      ? "LinkedIn post"
                      : "Instagram carousel"
                  } sample`}
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
