import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { LegalLayout } from "@/components/LegalLayout";
import { termsContent } from "@/lib/content";

export const metadata: Metadata = withSeo("/terms", {
  title: "Terms of Service",
  description:
    "Terms governing your access to and use of the makeasyAI website, interactive demonstrations, and editorial resources.",
});

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow={termsContent.eyebrow}
      title={termsContent.title}
      summary={termsContent.summary}
      lastUpdated={termsContent.lastUpdated}
      sections={termsContent.sections}
    />
  );
}
