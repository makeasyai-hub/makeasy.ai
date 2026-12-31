import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { ShieldCheck, Lock, Ban, UserCheck, Trash2 } from "lucide-react";
import { trustSecurityItems } from "@/lib/content";
import { PageIntro, SectionHeading } from "@/components/GridMarkers";
import { MagneticButton } from "@/components/MagneticButton";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = withSeo("/trust", {
  title: "Trust & Security",
  description:
    "How makeasyAI approaches access controls, encryption, human approvals, and client data handling.",
});

const iconMap = {
  access: ShieldCheck,
  encryption: Lock,
  "no-sale": Ban,
  "human-control": UserCheck,
  deletion: Trash2,
};

export default function TrustPage() {
  return (
    <>
      <PageIntro
        label="TRUST & SECURITY"
        title="Practical safeguards."
        accent="Built into every workflow."
        description="Security, access boundaries, and human oversight are part of the project scope from day one."
      />

      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="CORE COMMITMENTS"
            title="Clear rules for"
            accent="how data is handled."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {trustSecurityItems.map((item, idx) => {
              const Icon = iconMap[item.key];
              return (
                <article
                  key={item.key}
                  data-stagger-item
                  className="rounded-2xl bg-[#171717] border border-white/12 p-7 flex flex-col justify-between gap-8 hover:border-[#ff6320]/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-xl bg-[#ff6320]/15 border border-[#ff6320]/30 flex items-center justify-center text-[#ff6320]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#666666]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#f2f2f2] leading-snug">
                    {item.label}
                  </h3>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="/privacy" variant="orange" size="md">
              Read our Privacy Policy
            </MagneticButton>
            <Link
              href="/solutions#boundaries"
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#b4b4b4] hover:text-[#ff6320] underline underline-offset-4"
            >
              See our Solutions boundaries →
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Questions about security or data access?"
        text="Tell us what your workflow involves and we will clarify permissions before scoping."
      />
    </>
  );
}
