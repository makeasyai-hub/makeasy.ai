import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentDetailView } from "@/components/AgentDetailView";

export const metadata: Metadata = withSeo("/agents/instagram", {
  title: "Make Spark — Instagram AI Agent",
  description:
    "Try a live Instagram carousel sample from Make Spark and see how it drafts posts, captions and Reel scripts for your approval before anything is published.",
});

export default function InstagramAgentPage() {
  return <AgentDetailView id="instagram" />;
}
