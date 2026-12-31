import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentDetailView } from "@/components/AgentDetailView";

export const metadata: Metadata = withSeo("/agents/linkedin", {
  title: "Make Pulse — LinkedIn AI Agent",
  description:
    "Try a live LinkedIn post sample from Make Pulse and explore how it supports reviewable LinkedIn workflows.",
});

export default function LinkedInAgentPage() {
  return <AgentDetailView id="linkedin" />;
}
