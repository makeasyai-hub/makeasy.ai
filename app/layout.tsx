import type { Metadata } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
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
  title: {
    default: "MakeasyAI — Ready-built agents. Custom AI.",
    template: "%s | MakeasyAI",
  },
  description:
    "Explore team-built AI agents and custom AI development for your business.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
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
