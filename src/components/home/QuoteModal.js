"use client";

import { useEffect, useRef } from "react";
import QuoteForm from "./QuoteForm";
import Icon from "../Icon";
import { useTheme } from "./ThemeProvider";
import { resume, site, whatsappLink } from "@/data/site";

const TABS = [
  { id: "hire", label: "I'm hiring" },
  { id: "project", label: "I have a project" },
];

/** The contact pop-up: a tab for recruiters and a tab for clients. Escape or the X closes it. */
export default function QuoteModal() {
  const { quoteOpen, quoteMode, setQuoteMode, closeQuote } = useTheme();
  const panel = useRef(null);
  const hire = quoteMode === "hire";

  useEffect(() => {
    if (!quoteOpen) return;
    const onKey = (e) => e.key === "Escape" && closeQuote();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("input:not([type=checkbox]):not([type=hidden])")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [quoteOpen, closeQuote]);

  if (!quoteOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm animate-fadein sm:items-center sm:p-6" onClick={closeQuote}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-canvas text-fg shadow-2xl animate-rise sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={closeQuote}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full border border-line p-2 text-muted hover:text-fg"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
        <div className="px-6 pb-2 pt-7 sm:px-8">
          <p id="quote-title" className="font-serif text-3xl font-bold tracking-tight">
            {hire ? "Let's talk about the role" : "Start a project"}
          </p>
          <div role="tablist" aria-label="What brings you here" className="mt-5 inline-flex rounded-full border border-line bg-surface p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={quoteMode === t.id}
                onClick={() => setQuoteMode(t.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${quoteMode === t.id ? "bg-fg text-canvas" : "text-muted hover:text-fg"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-muted">
            {hire ? (
              <>
                I reply within a day. Want the details first?{" "}
                <a href={resume.url} target="_blank" rel="noopener" className="font-semibold text-fg underline underline-offset-4">Download my résumé</a> or{" "}
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">see my LinkedIn</a>.
              </>
            ) : (
              <>
                Tell me what you need and I will reply within a day. Prefer to talk?{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">WhatsApp</a>,{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-fg underline underline-offset-4">email</a> or{" "}
                <a href={`tel:${site.phoneRaw}`} className="font-semibold text-fg underline underline-offset-4">call {site.phone}</a>.
              </>
            )}
          </p>
        </div>
        <div className="p-3 sm:p-4">
          <QuoteForm key={quoteMode} mode={quoteMode} bare />
        </div>
      </div>
    </div>
  );
}
