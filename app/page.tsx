import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = withSeo("/", {
  title: {
    absolute: "Ready-built agents. Custom AI. | MakeasyAI",
  },
  description:
    "Ready-built AI agents and custom AI solutions designed around real business work, clear approvals, and thoughtful integration.",
});

export default function HomePage() {
  return <HomeView />;
}
