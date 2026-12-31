import type { Metadata } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { agents } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { ModalProvider } from "@/components/ModalProvider";
import { CookieConsentProvider } from "@/components/CookieConsentProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollMotionProvider } from "@/components/ScrollEffects";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: "MakeasyAI — Ready-built agents. Custom AI.",
    template: "%s | MakeasyAI",
  },
  description:
    "Explore team-built AI agents and custom AI development for your business.",
};

const agentPaths: Record<string, string> = {
  linkedin: "/agents/linkedin",
  instagram: "/agents/instagram",
  leads: "/agents/leads",
  support: "/agents/support",
  voice: "/agents/voice",
};

// Business details for search engines (schema.org), built from the site's own content.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Makeasy AI",
      legalName: "Makeasy AI Pvt Ltd",
      alternateName: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/makeasy-logo.svg`,
      email: "info@makeasyai.dev",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "info@makeasyai.dev",
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
      },
      areaServed: "Worldwide",
      makesOffer: [
        ...agents.map((agent) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: agent.name,
            description: agent.description,
            url: `${SITE_URL}${agentPaths[agent.id] ?? "/agents"}`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom AI development",
            url: `${SITE_URL}/solutions`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="fixed -top-20 left-4 z-[120] bg-[#ff6320] text-[#111111] px-4 py-2.5 rounded-md font-mono text-xs font-semibold focus:top-4 transition-all"
        >
          Skip to content
        </a>
        <CookieConsentProvider>
          <ModalProvider>
            <CustomCursor />
            <SiteHeader />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              <ScrollMotionProvider>{children}</ScrollMotionProvider>
            </main>
            <SiteFooter />
          </ModalProvider>
        </CookieConsentProvider>
      </body>
    </html>
  );
}
