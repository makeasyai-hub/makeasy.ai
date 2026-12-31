import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { LegalLayout } from "@/components/LegalLayout";
import { privacyPolicyContent } from "@/lib/content";

export const metadata: Metadata = withSeo("/privacy", {
  title: "Privacy Policy",
  description:
    "Learn how makeasyAI collects, uses, stores, and protects personal information across our website, live demos, and contact enquiries.",
});

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow={privacyPolicyContent.eyebrow}
      title={privacyPolicyContent.title}
      summary={privacyPolicyContent.summary}
      lastUpdated={privacyPolicyContent.lastUpdated}
      sections={privacyPolicyContent.sections}
    />
  );
}
