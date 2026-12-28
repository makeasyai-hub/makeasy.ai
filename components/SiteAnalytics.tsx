"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import {
  ANALYTICS_COOKIE_PREFIXES,
  CLARITY_PROJECT_ID,
  GA_MEASUREMENT_ID,
  VERCEL_WEB_ANALYTICS,
  isValidClarityId,
  isValidGaId,
} from "@/lib/analytics";

type Queue = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: Queue;
  }
}

const gaId = isValidGaId(GA_MEASUREMENT_ID) ? GA_MEASUREMENT_ID : "";
const clarityId = isValidClarityId(CLARITY_PROJECT_ID) ? CLARITY_PROJECT_ID : "";

function removeAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]?.trim();
    if (!name || !ANALYTICS_COOKIE_PREFIXES.some((p) => name.startsWith(p))) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/**
 * Vercel Web Analytics loads for every visitor: it sets no cookies and stores nothing in the browser.
 * Google Analytics and Microsoft Clarity load only after the visitor accepts analytics in the cookie banner.
 */
export function SiteAnalytics({ analyticsAccepted }: { analyticsAccepted: boolean }) {
  const wasAccepted = useRef(analyticsAccepted);

  useEffect(() => {
    if (wasAccepted.current && !analyticsAccepted) {
      // Consent withdrawn: tell both tools, delete their cookies, and reload so their scripts are gone.
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      removeAnalyticsCookies();
      window.location.reload();
    }
    wasAccepted.current = analyticsAccepted;
  }, [analyticsAccepted]);

  return (
    <>
      {VERCEL_WEB_ANALYTICS && (
        <>
          <Script id="vercel-web-analytics-queue" strategy="afterInteractive">
            {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}
          </Script>
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        </>
      )}

      {analyticsAccepted && gaId && (
        <>
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${gaId}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {analyticsAccepted && clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");
window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });`}
        </Script>
      )}
    </>
  );
}
