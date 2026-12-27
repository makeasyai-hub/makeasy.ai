import React from "react";
import Link from "next/link";
import { agents } from "@/lib/content";
import { Eyebrow, SectionHeading } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";
import { AgentVisual } from "./AgentVisual";
import { DemoChat } from "./DemoChat";
import { SupportDemo } from "./SupportDemo";
import { VoiceDemo } from "./VoiceDemo";
import { LeadExample } from "./LeadExample";
import { FAQAccordion } from "./FAQAccordion";
import { CTASection } from "./CTASection";

const defaultFaqs = [
  {
    q: "Is this agent ready to buy online?",
    a: "The team has built the agent, but this preview is not live checkout. Availability, features and purchase terms must be confirmed with the team.",
  },
  {
    q: "Are the steps above confirmed product features?",
    a: "No. They illustrate a workflow to discuss. The team must demonstrate and confirm the actual product behaviour before you commit.",
  },
  {
    q: "Can it be adapted to our process?",
    a: "Share the changes you need. We’ll assess whether they fit the existing product or require a separate custom development scope.",
  },
];

export function AgentDetailView({
  id,
}: {
  id: "linkedin" | "instagram" | "leads" | "support" | "voice";
}) {
  const agent = agents.find((a) => a.id === id)!;
  const isLeads = id === "leads";
  const isSupport = id === "support";
  const isVoice = id === "voice";

  return (
    <>
      {/* Hero — Light Stone */}
      <section className="surface-stone border-b border-black/10 pb-20 pt-8 md:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#555555] mb-10"
          >
            <Link
              href="/agents"
              className="text-[#111111] underline underline-offset-4 hover:text-[#ff6320]"
            >
              Our AI Agents
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#ff6320]">{agent.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <Eyebrow className="mb-5">
                {isLeads || isVoice ? "TEAM-BUILT / SET UP FOR YOU" : "TEAM-BUILT / LIVE AGENT"}
              </Eyebrow>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[74px] font-bold tracking-[-0.04em] leading-[1.02] text-[#111111] mb-6">
                {isLeads || isSupport || isVoice ? agent.name : agent.name.split(" ")[0]}
                <br />
                <span className="inline-block mt-2 bg-[#ff6320] text-[#111111] px-3 py-1 rounded-[5px] text-3xl sm:text-5xl font-semibold">
                  Meet your next possibility.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#454545] max-w-xl leading-relaxed mb-8">
                {agent.heroDescription}
              </p>
              <MagneticButton href={isLeads ? "#example" : "#live-demo"} variant="dark" size="lg">
                {isLeads || isVoice ? agent.ctaLabel : "Try the live demo"}
              </MagneticButton>
            </div>

            <div className="lg:col-span-5 group">
              <AgentVisual
                id={agent.id}
                mark={agent.mark}
                channel={agent.channel}
                index={agents.indexOf(agent)}
                large
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Steps — Light Stone Clean */}
      <section className="surface-stone-clean py-20 md:py-24 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label={agent.workflowHeading.label}
            title={agent.workflowHeading.title}
            accent={agent.workflowHeading.accent}
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {agent.sample.map((stepTitle, i) => (
              <div
                key={stepTitle}
                data-stagger-item
                className="relative border-t border-black/20 pt-6"
              >
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-2.5">
                  {stepTitle}
                </h3>
                <p className="text-sm text-[#4f4f4f] leading-relaxed">
                  {agent.stepDetails[i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Interactive Demo Widget — Dark Carbon */}
      {isLeads ? <LeadExample /> : isSupport ? <SupportDemo /> : isVoice ? <VoiceDemo /> : <DemoChat agentId={id} />}

      {/* Confirm Before You Commit — Light Stone */}
      <section className="surface-stone py-20 md:py-24 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="CONFIRM BEFORE YOU COMMIT"
            title="A useful walkthrough."
            accent="Clear expectations."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <article
              data-stagger-item
              className="rounded-2xl bg-[#efefef] border border-black/15 p-8 sm:p-10"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111111] mb-3">
                Ask for a demonstration
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed mb-6">
                Review the current agent using representative tasks. Confirm
                supported features, exceptions and human controls with the team.
              </p>
              <ul className="space-y-2.5 text-sm text-[#353535]">
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Actual inputs and
                  outputs
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Supported account
                  types and integrations
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Setup requirements
                  and limitations
                </li>
              </ul>
            </article>

            <article
              data-stagger-item
              className="rounded-2xl bg-[#efefef] border border-black/15 p-8 sm:p-10"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111111] mb-3">
                Agree on the deployment
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed mb-6">
                Commercial and operational details are not finalized in this
                preview. Discuss them before purchase.
              </p>
              <ul className="space-y-2.5 text-sm text-[#353535]">
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Price, licensing and
                  usage charges
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Data access and
                  permissions
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#ff6320]">→</span>Hosting, support and
                  change handling
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Product FAQ — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <Eyebrow dark className="mb-4">
              PRODUCT QUESTIONS
            </Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#f2f2f2]">
              Know what
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                you’re choosing.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7">
            <FAQAccordion
              dark
              items={agent.faqs ?? defaultFaqs}
            />
          </div>
        </div>
      </section>

      <CTASection
        title={`Let’s talk about ${isLeads || isSupport || isVoice ? "" : "the "}${agent.name}.`}
        text="Bring your use case. We’ll help clarify fit and next steps."
      />
    </>
  );
}
