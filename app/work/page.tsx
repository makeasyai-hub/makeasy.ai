import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { WorkView } from "@/components/WorkView";

export const metadata: Metadata = withSeo("/work", {
  title: "Our Work & Demos",
  description:
    "Explore interactive scripted workflow concepts showing how scoped AI assistants handle context, gaps, and approval boundaries.",
});

export default function WorkPage() {
  return <WorkView />;
}
