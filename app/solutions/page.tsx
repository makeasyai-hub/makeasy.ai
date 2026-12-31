import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { SolutionsView } from "@/components/SolutionsView";

export const metadata: Metadata = withSeo("/solutions", {
  title: "Custom AI Solutions",
  description:
    "Custom AI agents, assistants, and connected workflows built around your tools, approvals, and security boundaries.",
});

export default function SolutionsPage() {
  return <SolutionsView />;
}
