import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentDetailView } from "@/components/AgentDetailView";

export const metadata: Metadata = withSeo("/agents/leads", {
  title: "Make Signal — Lead Ranking AI Agent",
  description:
    "Make Signal reads new enquiries, ranks them from P0 to P3 and flags the urgent ones. Set up for your business, under your own brand.",
});

export default function LeadsAgentPage() {
  return <AgentDetailView id="leads" />;
}
