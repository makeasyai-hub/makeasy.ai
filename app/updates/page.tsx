import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { UpdatesView } from "@/components/UpdatesView";

export const metadata: Metadata = withSeo("/updates", {
  title: "AI News & Updates",
  description:
    "AI news, release notes, industry trends, and practical implementation guides from makeasyAI.",
});

export default function UpdatesPage() {
  return (
    <>
      <UpdatesView />
      {process.env.NODE_ENV === "development" && (
        <aside
          aria-label="Local preview"
          className="fixed right-4 bottom-4 z-50 px-4 py-2.5 rounded-full bg-[#151515] border border-white/20 text-xs font-mono text-[#f2f2f2] shadow-lg"
        >
          <Link
            href="/updates/preview"
            className="hover:text-[#ff6320] transition-colors"
          >
            Preview sample guide →
          </Link>
        </aside>
      )}
    </>
  );
}
