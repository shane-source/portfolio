"use client";

import { useTheme } from "./ThemeProvider";

/** Opens the contact pop-up on the project tab. */
export default function HireButtons({ projectLabel = "Build something like this" }) {
  const { openQuote } = useTheme();
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => openQuote("project")}
        className="rounded-full bg-fg px-6 py-3 text-sm font-bold text-canvas transition hover:opacity-85"
      >
        {projectLabel}
      </button>
    </div>
  );
}
