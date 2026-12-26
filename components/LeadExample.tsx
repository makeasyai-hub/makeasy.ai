"use client";

import React, { useState } from "react";
import { SectionHeading } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";

const examples = [
  {
    from: "Regional furniture retailer",
    size: "50–200 people",
    via: "Contact form",
    message:
      "We need an assistant that answers stock and delivery questions on our website. Budget is approved and we would like to start next month.",
    priority: "P0",
    verdict: "Answer first",
    budget: "Suits the work requested",
    reason: "Approved budget, clear task and an established company.",
    next: "Email alert sent to the team",
  },
  {
    from: "Two-person design studio",
    size: "1–10 people",
    via: "Direct email",
    message:
      "Could you help us sort incoming project requests? We have a modest budget and are comparing a few options.",
    priority: "P2",
    verdict: "Worth a look",
    budget: "May need a smaller scope",
    reason: "Clear task, but a small team and a budget that needs checking.",
    next: "Added to the sheet for follow-up",
  },
  {
    from: "Student project",
    size: "1 person",
    via: "Contact form",
    message:
      "I want a full booking platform with an app and payments. I don’t have a budget for it yet.",
    priority: "P3",
    verdict: "When you have time",
    budget: "Too low for the work requested",
    reason: "A large task with no budget behind it.",
    next: "Added to the sheet, no alert",
  },
];

export function LeadExample() {
  const [selected, setSelected] = useState(0);
  const lead = examples[selected];

  return (
    <section
      id="example"
      className="surface-carbon py-20 md:py-28 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          dark
          label="AN EXAMPLE"
          title="Three enquiries."
          accent="One clear order."
          description="Choose an enquiry to see how it could be ranked. These are made-up examples. Your own rules decide the real ranking."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            role="group"
            aria-label="Example enquiries"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {examples.map((item, i) => (
              <button
                key={item.from}
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={`flex-1 flex items-center gap-5 text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                  selected === i
                    ? "bg-[#1f1f1f] border-[#ff6320]"
                    : "bg-[#171717] border-white/12 hover:border-white/35"
                }`}
              >
                <span
                  className={`shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-display text-lg font-bold ${
                    selected === i
                      ? "bg-[#ff6320] text-[#111111]"
                      : "bg-white/10 text-[#f2f2f2]"
                  }`}
                >
                  {item.priority}
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-[#f2f2f2]">
                    {item.from}
                  </span>
                  <span className="block text-sm text-[#9e9e9e]">
                    {item.via}, {item.size}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <article
            aria-live="polite"
            className="lg:col-span-7 rounded-2xl bg-[#181818] border border-white/12 p-6 sm:p-9"
          >
            <p className="text-base leading-relaxed text-[#d4d4d4] mb-7">
              “{lead.message}”
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-6">
              <span className="text-[#ff6320]">{lead.priority}</span>{" "}
              {lead.verdict}
            </h3>
            <dl className="text-sm">
              {[
                ["Budget check", lead.budget],
                ["Why", lead.reason],
                ["What happens next", lead.next],
              ].map(([term, detail]) => (
                <div
                  key={term}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3.5 border-t border-white/10"
                >
                  <dt className="text-[#9e9e9e]">{term}</dt>
                  <dd className="sm:col-span-2 text-[#f2f2f2]">{detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="mt-8">
          <MagneticButton href="/contact?interest=Make%20Signal" variant="orange">
            Ask about Make Signal
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
