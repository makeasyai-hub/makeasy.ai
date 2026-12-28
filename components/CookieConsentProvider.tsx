"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SiteAnalytics } from "@/components/SiteAnalytics";

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  savedAt: string;
};

export const CONSENT_STORAGE_KEY = "makeasy_cookie_consent_v2";
const STORAGE_KEY = CONSENT_STORAGE_KEY;

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerSnapshot(): string | null {
  return null;
}

type CookieContextValue = {
  preferences: CookiePreferences | null;
  reopenBanner: () => void;
};

const CookieConsentContext = createContext<CookieContextValue>({
  preferences: null,
  reopenBanner: () => {},
});

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}

export function CookieConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawStored = useSyncExternalStore(
    subscribeStorage,
    getClientSnapshot,
    getServerSnapshot
  );

  const [savedOverride, setSavedOverride] = useState<CookiePreferences | null>(
    null
  );
  const [manualOpen, setManualOpen] = useState<boolean | null>(null);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  let parsedStored: CookiePreferences | null = null;
  if (rawStored) {
    try {
      parsedStored = JSON.parse(rawStored) as CookiePreferences;
    } catch {
      parsedStored = null;
    }
  }

  const preferences = savedOverride ?? parsedStored;
  const isHydrated = rawStored !== null;
  const bannerOpen =
    manualOpen !== null ? manualOpen : isHydrated && !preferences;

  const persistChoice = (analytics: boolean) => {
    const next: CookiePreferences = {
      necessary: true,
      analytics,
      savedAt: new Date().toISOString(),
    };
    setSavedOverride(next);
    setAnalyticsDraft(analytics);
    setManualOpen(false);
    setShowPreferences(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const reopenBanner = () => {
    setAnalyticsDraft(Boolean(preferences?.analytics));
    setShowPreferences(true);
    setManualOpen(true);
  };

  return (
    <CookieConsentContext.Provider value={{ preferences, reopenBanner }}>
      {children}

      {/* Google Analytics and Clarity load only when preferences?.analytics === true */}
      <SiteAnalytics analyticsAccepted={preferences?.analytics === true} />

      <AnimatePresence>
        {bannerOpen && (
          <motion.aside
            role="dialog"
            aria-label="Cookie consent"
            aria-live="polite"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-4 z-[90] max-w-4xl mx-auto rounded-2xl bg-[#141414] text-[#f2f2f2] border border-white/15 p-5 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
                    COOKIE PREFERENCES
                  </div>
                  <p className="text-xs sm:text-sm text-[#d2d2d2] leading-relaxed">
                    We use essential storage to keep the site working and count
                    visits without cookies. Google Analytics and Microsoft
                    Clarity are off by default and only load if you accept
                    them. Read our{" "}
                    <Link
                      href="/cookies"
                      className="text-[#ff6320] underline underline-offset-4 hover:text-white"
                    >
                      Cookie Policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-[#ff6320] underline underline-offset-4 hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                {preferences && (
                  <button
                    type="button"
                    aria-label="Close cookie preferences"
                    onClick={() => {
                      setManualOpen(false);
                      setShowPreferences(false);
                    }}
                    className="self-end sm:self-start w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-lg text-[#b5b5b5] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>

              {showPreferences && (
                <div className="rounded-xl bg-[#1c1c1c] border border-white/10 p-4 sm:p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="text-sm font-medium text-[#f2f2f2]">
                        Necessary cookies
                      </div>
                      <p className="text-xs text-[#9c9c9c] mt-0.5">
                        Required for core site functionality and storing your
                        consent choice.
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/10 text-[#d8d8d8]">
                      Always on
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <label
                        htmlFor="cookie-analytics-toggle"
                        className="text-sm font-medium text-[#f2f2f2] cursor-pointer"
                      >
                        Analytics cookies
                      </label>
                      <p className="text-xs text-[#9c9c9c] mt-0.5">
                        Google Analytics and Microsoft Clarity, to see which
                        pages help visitors and where they come from. Off by
                        default.
                      </p>
                    </div>
                    <button
                      id="cookie-analytics-toggle"
                      type="button"
                      role="switch"
                      aria-checked={analyticsDraft}
                      onClick={() => setAnalyticsDraft((v) => !v)}
                      className={`relative shrink-0 w-12 h-7 rounded-full border transition-colors cursor-pointer ${
                        analyticsDraft
                          ? "bg-[#ff6320] border-[#ff6320]"
                          : "bg-[#0f0f0f] border-white/25"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-[#f2f2f2] transition-transform duration-200 ${
                          analyticsDraft ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* Accept all and Reject all intentionally share identical visual weight */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => persistChoice(true)}
                  className="px-5 py-2.5 rounded-full bg-[#f2f2f2] text-[#111111] border border-[#f2f2f2] text-xs font-semibold tracking-tight hover:bg-white transition-colors cursor-pointer"
                >
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={() => persistChoice(false)}
                  className="px-5 py-2.5 rounded-full bg-[#f2f2f2] text-[#111111] border border-[#f2f2f2] text-xs font-semibold tracking-tight hover:bg-white transition-colors cursor-pointer"
                >
                  Reject all
                </button>
                {showPreferences ? (
                  <button
                    type="button"
                    onClick={() => persistChoice(analyticsDraft)}
                    className="px-5 py-2.5 rounded-full bg-[#ff6320] text-[#111111] text-xs font-semibold tracking-tight hover:bg-[#ff7438] transition-colors cursor-pointer"
                  >
                    Save preferences
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPreferences(true)}
                    className="px-5 py-2.5 rounded-full bg-transparent text-[#d6d6d6] border border-white/25 text-xs font-medium hover:border-[#ff6320] hover:text-[#ff6320] transition-colors cursor-pointer"
                  >
                    Manage preferences
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </CookieConsentContext.Provider>
  );
}
