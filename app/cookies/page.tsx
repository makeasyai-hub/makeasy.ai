import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { LegalLayout } from "@/components/LegalLayout";
import { CookiesPageClient } from "@/components/CookiesPageClient";
import { cookiePolicyContent } from "@/lib/content";

export const metadata: Metadata = withSeo("/cookies", {
  title: "Cookie Policy",
  description:
    "Understand how makeasyAI uses essential cookies and how to manage optional analytics preferences.",
});

export default function CookiesPage() {
  return (
    <LegalLayout
      eyebrow={cookiePolicyContent.eyebrow}
      title={cookiePolicyContent.title}
      summary={cookiePolicyContent.summary}
      lastUpdated={cookiePolicyContent.lastUpdated}
      sections={cookiePolicyContent.sections}
      footerAction={<CookiesPageClient />}
    />
  );
}
