import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentDetailView } from "@/components/AgentDetailView";

export const metadata: Metadata = withSeo("/agents/voice", {
  title: "Make Echo — Voice Receptionist AI Agent",
  description:
    "Hear a sample call from Make Echo, a voice receptionist that answers questions, books appointments and passes callers to your team.",
});

export default function VoiceAgentPage() {
  return <AgentDetailView id="voice" />;
}
