import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = withSeo("/about", {
  title: "About Makeasy AI",
  description:
    "Meet makeasyAI — a practical AI agency combining ready-built agents and custom development with clear expectations.",
});

export default function AboutPage() {
  return <AboutView />;
}
