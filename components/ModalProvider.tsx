"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { modalCopy } from "@/lib/content";
import { MagneticButton } from "./MagneticButton";

type ModalKind = "privacy" | "terms" | null;

type ModalContextValue = {
  openInfo: (kind: "privacy" | "terms") => void;
  openDraft: (text: string) => void;
};

const ModalContext = createContext<ModalContextValue>({
  openInfo: () => {},
  openDraft: () => {},
});

export function useSiteModal() {
  return useContext(ModalContext);
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [info, setInfo] = useState<ModalKind>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const focusBeforeRef = useRef<HTMLElement | null>(null);

  const isOpen = Boolean(info || draft);

  const close = () => {
    setInfo(null);
    setDraft(null);
    setCopied(false);
    setCopyError(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      focusBeforeRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!isOpen && dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
      focusBeforeRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const activeCopy = info ? modalCopy[info] : null;

  return (
    <ModalContext.Provider
      value={{
        openInfo: (kind) => {
          setDraft(null);
          setInfo(kind);
        },
        openDraft: (text) => {
          setInfo(null);
          setDraft(text);
        },
      }}
    >
      {children}

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="site-dialog-title"
        className="m-auto w-[min(700px,calc(100%-32px))] max-h-[88dvh] overflow-auto rounded-2xl bg-[#161616] text-[#f2f2f2] border border-white/15 p-7 sm:p-11 shadow-[0_35px_100px_rgba(0,0,0,0.65)] backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={close}
          className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-xl text-[#f2f2f2] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors cursor-pointer"
        >
          ×
        </button>

        {activeCopy && (
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6320]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
              {activeCopy.eyebrow}
            </div>
            <h2
              id="site-dialog-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]"
            >
              {activeCopy.title}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#b4b4b4]">
              {activeCopy.primary}
            </p>
            <p className="text-sm leading-relaxed text-[#888888] border-t border-white/10 pt-4">
              {activeCopy.secondary}
            </p>
          </div>
        )}

        {draft !== null && (
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6320]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
              ENQUIRY DRAFT / NOT SENT
            </div>
            <h2
              id="site-dialog-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]"
            >
              Ready for your review.
            </h2>
            <p className="text-sm leading-relaxed text-[#b4b4b4]">
              Check your draft, then open it in your email app or copy it.
              Nothing has been submitted or stored by this preview.
            </p>
            <textarea
              aria-label="Enquiry draft"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setCopied(false);
              }}
              className="w-full min-h-[210px] rounded-xl bg-[#0e0e0e] border border-white/15 p-4 text-sm text-[#f2f2f2] leading-relaxed focus:border-[#ff6320]"
            />
            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticButton
                href={
                  "mailto:info@makeasyai.dev?subject=" +
                  encodeURIComponent("MakeasyAI enquiry") +
                  "&body=" +
                  encodeURIComponent(draft)
                }
                variant="orange"
              >
                Open email draft
              </MagneticButton>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(draft);
                    setCopied(true);
                  } catch {
                    setCopyError(true);
                  }
                }}
                className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium text-[#f2f2f2] hover:border-[#ff6320] transition-colors cursor-pointer"
              >
                {copied ? "Copied ✓" : "Copy draft"}
              </button>
            </div>
            {copied && (
              <p role="status" className="text-xs text-[#9ce8b6]">
                Copied. Paste into your email app when ready.
              </p>
            )}
            {copyError && (
              <p role="status" className="text-xs text-[#ff9d9d]">
                Select and copy the draft manually if automatic copy is
                unavailable.
              </p>
            )}
          </div>
        )}
      </dialog>
    </ModalContext.Provider>
  );
}
