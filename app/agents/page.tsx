import type { Metadata } from "next";
import { AgentsView } from "@/components/AgentsView";

export const metadata: Metadata = {
  title: "Our AI Agents",
  description:
    "Browse team-built AI agents including Make Pulse for LinkedIn, Make Spark for Instagram, Make Signal for lead ranking and Make Assist for customer support, or scope a custom build.",
};

export default function AgentsPage() {
  return <AgentsView />;
}
