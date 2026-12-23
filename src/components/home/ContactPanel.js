"use client";

import { useState } from "react";
import QuoteForm from "./QuoteForm";

/** The form on the page, with a switch between "I have a project" and "I'm hiring". */
export default function ContactPanel() {
  const [mode, setMode] = useState("project");
  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-2 shadow-[0_30px_60px_-35px_rgba(0,0,0,0.45)] sm:p-3">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-5">
        <p className="text-xl font-bold tracking-tight">{mode === "hire" ? "Tell me about the role" : "Tell me about your project"}</p>
        <div role="tablist" aria-label="What brings you here" className="inline-flex rounded-full bg-canvas p-1">
          {[
            ["project", "I have a project"],
            ["hire", "I'm hiring"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${mode === id ? "bg-fg text-canvas" : "text-fg/70 hover:text-fg"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <QuoteForm key={mode} mode={mode} bare />
    </div>
  );
}
