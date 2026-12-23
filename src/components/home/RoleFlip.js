"use client";

import { useEffect, useRef, useState } from "react";

const RINGS = 13;

/**
 * A spiral-bound notepad showing roles[index]. When index changes, the top page
 * flips up and over the rings, revealing the next role underneath.
 */
export default function RoleFlip({ roles, index }) {
  const [prev, setPrev] = useState(null); // the page that is flipping away
  const last = useRef(index);
  const flips = useRef(0);

  useEffect(() => {
    if (last.current !== index) {
      setPrev({ text: roles[last.current], key: ++flips.current });
      last.current = index;
    }
  }, [index, roles]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="relative mt-6 w-full max-w-[36rem] [perspective:1400px]">
      {/* pages underneath, with a dark backing board at the very bottom */}
      <div aria-hidden="true" className="absolute inset-x-2 -bottom-3 top-3 rounded-[1.2rem] bg-[#16181a] shadow-[0_22px_40px_-14px_rgba(0,0,0,0.6)]" />
      <div aria-hidden="true" className="absolute inset-x-1 -bottom-1.5 top-2 rounded-[1.2rem] border border-black/10 bg-[#e6e6e1]" />

      {/* the current page */}
      <div className="relative rounded-[1.2rem] bg-white px-7 pb-7 pt-9 shadow-[0_2px_0_rgba(0,0,0,0.06)] sm:px-9">
        <p className="text-[length:clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-tight text-[#2b2d30]" aria-live="polite">
          {roles[index]}
        </p>
        <span className="absolute bottom-2.5 right-4 font-mono text-[10px] font-medium text-[#9a9ca0]">
          {pad(index + 1)} / {pad(roles.length)}
        </span>
      </div>

      {/* the page flipping over the top */}
      {prev && (
        <div
          key={prev.key}
          aria-hidden="true"
          onAnimationEnd={() => setPrev(null)}
          className="absolute inset-0 origin-top rounded-[1.2rem] bg-white px-7 pb-7 pt-9 [backface-visibility:hidden] animate-pageflip sm:px-9"
        >
          <p className="text-[length:clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-tight text-[#2b2d30]">{prev.text}</p>
        </div>
      )}

      {/* spiral rings */}
      <div aria-hidden="true" className="absolute -top-3 left-5 right-5 z-10 flex justify-between">
        {Array.from({ length: RINGS }).map((_, n) => (
          <span key={n} className="h-6 w-[9px] rounded-full border-[2px] border-[#7d8085] bg-transparent dark:border-[#e9e9e6]" />
        ))}
      </div>
    </div>
  );
}
