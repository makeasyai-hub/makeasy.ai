"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { businessInfo, contactContent } from "@/lib/content";
import { ArrowUpRight } from "./BrandMark";
import { CornerBrackets, Eyebrow, PageIntro, SectionHeading } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";

type BudgetCurrency = keyof typeof contactContent.budgetRanges;

export function ContactView() {
  const searchParams = useSearchParams();
  const initialInterest = searchParams.get("interest") || "";

  const [subject, setSubject] = useState<string | null>(null);
  const [currency, setCurrency] = useState<BudgetCurrency>("INR");
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const sending = useRef(false);

  const selectedInterest = subject ?? initialInterest;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    if (String(data.get("_gotcha") || "")) return;

    sending.current = true;
    setStatus("sending");
    setError("");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch(contactContent.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        setStatus("error");
        setError(
          response.status === 429
            ? "Too many attempts. Please wait a little before trying again."
            : "Your enquiry could not be submitted. Your details are still here. Please try again or email info@makeasyai.dev."
        );
        return;
      }

      setStatus("success");
      form.reset();
      setSubject("");
      setCurrency("INR");
      setBudget("");
    } catch {
      setStatus("error");
      setError(
        "We could not confirm submission. Your details are still here. Please check your connection before trying again, or email info@makeasyai.dev."
      );
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  return (
    <>
      <PageIntro
        label={contactContent.intro.label}
        title={contactContent.intro.title}
        accent={contactContent.intro.accent}
        description={contactContent.intro.description}
      />

      {/* Contact Form Section — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div data-reveal className="lg:col-span-5 space-y-6">
            <Eyebrow dark>YOUR IDEA STARTS HERE</Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#f2f2f2]">
              What would you
              <br />
              like to{" "}
              <span className="inline-block mt-1 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                make easier?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#a8a8a8] leading-relaxed max-w-sm">
              Ask about a team-built agent, discuss a custom project, or share a
              question about the fit.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${contactContent.email}`}
                className="inline-flex items-center gap-4 border-b border-[#ff6320] pb-2 text-base font-medium text-[#f2f2f2] hover:text-[#ff6320] transition-colors"
              >
                <span>{contactContent.email}</span>
                <ArrowUpRight className="w-4 h-4 text-[#ff6320]" />
              </a>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={businessInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MakeasyAI on LinkedIn"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/5 border border-white/15 font-mono text-xs uppercase tracking-[0.12em] text-[#e5e5e5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={businessInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MakeasyAI on Instagram"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/5 border border-white/15 font-mono text-xs uppercase tracking-[0.12em] text-[#e5e5e5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <p className="text-xs text-[#808080] leading-relaxed max-w-xs pt-2">
              Please don’t send passwords, customer records or confidential
              documents. We can agree on access and handling later.
            </p>
          </div>

          <div
            data-reveal
            className="lg:col-span-7 relative rounded-2xl bg-[#161616] border border-white/12 p-7 sm:p-10"
          >
            <CornerBrackets dark />
            <form
              onSubmit={submit}
              action={contactContent.formEndpoint}
              method="POST"
              aria-busy={status === "sending"}
              className="space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New makeasyAI website enquiry"
              />
              <div
                style={{
                  position: "absolute",
                  left: "-10000px",
                  width: 1,
                  height: 1,
                  overflow: "hidden",
                }}
                aria-hidden="true"
              >
                <label>
                  Leave this field empty
                  <input name="_gotcha" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <fieldset
                disabled={status === "sending"}
                className="space-y-5 border-0 p-0 m-0 min-w-0"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Your name *
                    </span>
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Email address *
                    </span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={150}
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Company name *
                    </span>
                    <input
                      name="company"
                      required
                      maxLength={200}
                      autoComplete="organization"
                      placeholder="Or your own name"
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Company size (optional)
                    </span>
                    <select
                      name="company_size"
                      defaultValue=""
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    >
                      <option value="">Please select</option>
                      {contactContent.companySizes.map((size) => (
                        <option key={size.value} value={size.value}>
                          {size.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                    What do you need? *
                  </span>
                  <select
                    name="interest"
                    required
                    value={selectedInterest}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                  >
                    <option value="">Please select</option>
                    <option value="Custom AI development">
                      Custom AI development
                    </option>
                    <option value="Make Pulse">Make Pulse</option>
                    <option value="Make Spark">Make Spark</option>
                    <option value="Make Signal">Make Signal</option>
                    <option value="Something else">Something else</option>
                  </select>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Currency
                    </span>
                    <select
                      value={currency}
                      onChange={(e) => {
                        setCurrency(e.target.value as BudgetCurrency);
                        setBudget("");
                      }}
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                    </select>
                  </label>
                  <label className="block space-y-2 sm:col-span-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]">
                      Budget for this project *
                    </span>
                    <select
                      name="budget"
                      required
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                    >
                      <option value="">Please select</option>
                      {contactContent.budgetRanges[currency].map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </label>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-requirement"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4c4c4]"
                  >
                    Describe your requirement *
                  </label>
                  <p className="text-xs text-[#9c9c9c]">
                    Please don&apos;t include passwords or sensitive personal
                    data in this form.
                  </p>
                  <textarea
                    id="contact-requirement"
                    name="requirement"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={4}
                    className="w-full rounded-lg bg-[#0f0f0f] border border-white/15 px-4 py-3 text-sm text-[#f2f2f2] focus:border-[#ff6320]"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    name="updates_opt_in"
                    value="yes"
                    defaultChecked={false}
                    className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#0f0f0f] accent-[#ff6320]"
                  />
                  <span className="text-xs sm:text-sm text-[#c8c8c8]">
                    Send me updates from makeasyAI.
                  </span>
                </label>

                <div className="space-y-3 pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={status === "sending"}
                    variant="orange"
                    size="lg"
                  >
                    {status === "sending" ? "Sending…" : "Send my enquiry"}
                  </MagneticButton>

                  <p className="text-xs text-[#a4a4a4]">
                    By submitting, you agree to our{" "}
                    <Link
                      href="/privacy"
                      className="text-[#ff6320] underline underline-offset-4 hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                    . We reply within 1–2 business days.
                  </p>
                </div>
              </fieldset>

              <div aria-live="polite" aria-atomic="true">
                {status === "success" && (
                  <p
                    role="status"
                    className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-400/30 text-sm text-emerald-200"
                  >
                    Thank you! Your enquiry has been submitted successfully.
                  </p>
                )}
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="p-4 rounded-xl bg-red-950/60 border border-red-400/30 text-sm text-red-200"
                >
                  {error}
                </p>
              )}

              <p className="text-[11px] text-[#808080] leading-relaxed">
                Submitting sends your details to makeasyAI through Formspree,
                which processes and stores the enquiry and sends us an email
                notification. Please share only information needed to discuss
                your project.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* What Happens Next — Light Stone */}
      <section className="surface-stone py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="WHAT HAPPENS NEXT"
            title="A conversation first."
            accent="A commitment after clarity."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {contactContent.nextSteps.map((step) => (
              <div
                key={step.num}
                data-stagger-item
                className="relative border-t border-black/20 pt-6"
              >
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  {step.num}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4e4e4e] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
