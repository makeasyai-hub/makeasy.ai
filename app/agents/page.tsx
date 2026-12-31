import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { AgentsView } from "@/components/AgentsView";

export const metadata: Metadata = withSeo("/agents", {
  title: "Our AI Agents",
  description:
    "Browse team-built AI agents including Make Pulse for LinkedIn, Make Spark for Instagram, Make Signal for lead ranking, Make Assist for customer support and Make Echo for phone calls, or scope a custom build.",
});

export default function AgentsPage() {
  return <AgentsView />;
}
