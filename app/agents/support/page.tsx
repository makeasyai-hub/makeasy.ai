import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentDetailView } from "@/components/AgentDetailView";

export const metadata: Metadata = withSeo("/agents/support", {
  title: "Make Assist — Customer Support AI Agent",
  description:
    "Try Make Assist, a customer support agent that answers from approved FAQs and documents, opens tickets and hands over to a person.",
});

export default function SupportAgentPage() {
  return <AgentDetailView id="support" />;
}
