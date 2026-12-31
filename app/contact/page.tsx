import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { Suspense } from "react";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = withSeo("/contact", {
  title: "Contact Makeasy AI",
  description:
    "Tell makeasyAI about your workflow challenge or agent interest. We reply within 1–2 business days.",
});

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-stone py-32 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#555555]">
          Loading contact form…
        </div>
      }
    >
      <ContactView />
    </Suspense>
  );
}
