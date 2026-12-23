"use client";

import { useState } from "react";

/** A lamp pull cord hanging from the top of the screen. Pull it to switch between light and dark. */
export default function PullCord({ dark, onPull }) {
  const [pulling, setPulling] = useState(false);

  function pull() {
    setPulling(true);
    setTimeout(onPull, 180); // switch while the cord is at its lowest point
    setTimeout(() => setPulling(false), 600);
  }

  return (
    <button
      type="button"
      onClick={pull}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Pull for the lights" : "Pull for dark mode"}
      className="group fixed right-6 top-0 z-[60] hidden flex-col items-center md:flex lg:right-14"
    >
      <span className={`flex flex-col items-center ${pulling ? "animate-tug" : "transition-transform duration-300 group-hover:translate-y-1.5"}`}>
        <span aria-hidden="true" className="h-56 w-[2px] rounded-full bg-gradient-to-b from-[#bfb8a8] to-[#e4dccb] shadow-[0_0_6px_rgba(0,0,0,0.25)]" />
        <svg aria-hidden="true" width="18" height="30" viewBox="0 0 18 30" className="-mt-px drop-shadow">
          <defs>
            <linearGradient id="brass" x1="0" x2="1">
              <stop offset="0" stopColor="#8A6427" />
              <stop offset="0.5" stopColor="#E7C27A" />
              <stop offset="1" stopColor="#8A6427" />
            </linearGradient>
          </defs>
          <rect x="7" y="0" width="4" height="5" rx="1" fill="url(#brass)" />
          <path d="M9 4 C 3 10, 2 20, 5 26 Q 9 30 13 26 C 16 20, 15 10, 9 4 Z" fill="url(#brass)" />
        </svg>
      </span>
    </button>
  );
}
