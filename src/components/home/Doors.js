"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Door from "./Door";
import { doors } from "@/data/site";

const ZOOM = 9; // how far the "camera" moves into the doorway
const RETURN_KEY = "door-return";

function Check() {
  return (
    <span aria-hidden="true" className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-fg/85 text-canvas">
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  );
}

/** What sits beside a door while you point at it: title, short line and checklist. */
function DoorInfo({ door, side, visible }) {
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute top-1/2 z-20 hidden w-[42%] -translate-y-1/2 transition-all duration-500 lg:block ${
        side === "right" ? "left-[54%]" : "right-[54%]"
      } ${visible ? "opacity-100" : "translate-x-3 opacity-0"}`}
    >
      <p className="text-[length:clamp(1.8rem,2.6vw,2.4rem)] font-semibold leading-tight tracking-tight">{door.title}</p>
      <p className="mt-1 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-fg/70">{door.tagline}</p>
      <ul className="mt-5 space-y-2.5">
        {door.checklist.map((c) => (
          <li key={c} className="flex items-center gap-3 text-[15px] font-medium text-fg/90">
            <Check />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Doors() {
  const router = useRouter();
  const section = useRef(null);
  const stage = useRef(null);
  const doorRefs = useRef([]);
  const [hover, setHover] = useState(null);
  // phase: null | { i, step: "open" | "zoom" | "zoomed" | "unzoom" | "closing" }
  const [phase, setPhase] = useState(null);
  const [origin, setOrigin] = useState("50% 60%");

  const busy = phase !== null;

  function originFor(i) {
    const s = stage.current?.getBoundingClientRect();
    const d = doorRefs.current[i]?.getBoundingClientRect();
    if (!s || !d) return "50% 60%";
    return `${d.left - s.left + d.width / 2}px ${d.top - s.top + d.height * 0.55}px`;
  }

  function enter(i) {
    if (busy) return;
    const door = doors[i];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return router.push(`/${door.slug}`);
    setHover(null);
    setOrigin(originFor(i));
    setPhase({ i, step: "open" });
    setTimeout(() => setPhase({ i, step: "zoom" }), 550);
    setTimeout(() => router.push(`/${door.slug}`), 1550);
  }

  // Coming back from a door page: start zoomed into that doorway, pull back out, then close the door.
  // The note in sessionStorage is only removed once the zoom-out has started. (In development React runs
  // this effect twice on purpose; removing the note straight away left the screen black.)
  useEffect(() => {
    let key = null;
    try {
      key = sessionStorage.getItem(RETURN_KEY);
    } catch {}
    const i = doors.findIndex((d) => d.key === key);
    if (i < 0) return;
    section.current?.scrollIntoView({ block: "center", behavior: "instant" });
    setOrigin(originFor(i));
    setPhase({ i, step: "zoomed" });
    const timers = [
      setTimeout(() => {
        try {
          sessionStorage.removeItem(RETURN_KEY);
        } catch {}
        setPhase({ i, step: "unzoom" });
      }, 80),
      setTimeout(() => setPhase({ i, step: "closing" }), 1300),
      setTimeout(() => setPhase(null), 2000),
    ];
    return () => {
      timers.forEach(clearTimeout);
      setPhase(null);
    };
  }, []);

  // Safety net: never leave the screen dark. If we are still on this page 2.5 s after going dark, reset.
  useEffect(() => {
    if (!phase || (phase.step !== "zoom" && phase.step !== "zoomed")) return;
    const t = setTimeout(() => setPhase(null), 2500);
    return () => clearTimeout(t);
  }, [phase]);

  // Coming back with the browser's Back button can restore a frozen copy of the page; reset it.
  useEffect(() => {
    const onShow = (e) => e.persisted && setPhase(null);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const zoomed = phase && (phase.step === "zoom" || phase.step === "zoomed");
  const stageStyle = {
    transform: zoomed ? `scale(${ZOOM})` : "scale(1)",
    transformOrigin: origin,
    transition: phase?.step === "zoomed" ? "none" : "transform 1s cubic-bezier(.65,0,.35,1)",
  };

  function doorState(i) {
    if (phase && phase.i === i) return phase.step === "closing" ? "closed" : "open";
    if (hover === i) return "ajar";
    return "closed";
  }

  return (
    <section ref={section} id="work" className="relative scroll-mt-16 overflow-hidden pt-28" aria-labelledby="doors-title">
      <h2 id="doors-title" className="px-5 text-center text-[length:clamp(2.2rem,5vw,4.2rem)] font-bold leading-tight tracking-[-0.035em]">
        Magic happens behind the doors
      </h2>

      <div ref={stage} style={stageStyle} className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-10 lg:mt-24">
        <ul className="relative z-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-12 lg:grid-cols-4 lg:gap-x-[4.5rem] lg:px-6">
          {doors.map((d, i) => {
            const dim = hover !== null && hover !== i;
            return (
              <li key={d.key} className={`transition-[opacity,filter] duration-500 ${dim ? "opacity-20 blur-[1px] saturate-50" : "opacity-100"}`}>
                <button
                  type="button"
                  ref={(el) => (doorRefs.current[i] = el)}
                  onMouseEnter={() => !busy && setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => !busy && setHover(i)}
                  onBlur={() => setHover(null)}
                  onClick={() => enter(i)}
                  aria-label={`Open the ${d.title} door`}
                  className="relative block w-full cursor-pointer rounded-t-full"
                >
                  <Door door={d} state={doorState(i)} />
                  <span
                    aria-hidden="true"
                    className={`absolute right-[4%] top-[47%] rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#2a2e31] shadow-lg transition-all duration-300 ${
                      hover === i && !busy ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                    }`}
                  >
                    Click to enter
                  </span>
                </button>
                {/* phones: a floor strip and the name under each door */}
                <div aria-hidden="true" className="h-3 rounded-b bg-[rgb(var(--floor))] shadow-[inset_0_2px_0_rgba(0,0,0,0.15)] lg:hidden" />
                <p className="mt-3 text-center text-sm font-semibold lg:hidden">{d.title}</p>
              </li>
            );
          })}
        </ul>

        {doors.map((d, i) => (
          <DoorInfo key={d.key} door={d} side={i < 2 ? "right" : "left"} visible={hover === i && !busy} />
        ))}
      </div>

      {/* the floor the doors stand on (wide screens) */}
      <div aria-hidden="true" className="relative hidden h-14 lg:block" style={{ background: "rgb(var(--floor))" }}>
        <div className="h-2.5 bg-black/20 shadow-[0_1px_0_rgba(255,255,255,0.08)]" />
      </div>
      <div className="h-16 lg:hidden" />

      {/* darkness while walking through the doorway */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[70] bg-[#0c0f11] transition-opacity ${
          zoomed ? "opacity-100 delay-500 duration-500" : "opacity-0 duration-700"
        } ${phase?.step === "zoomed" ? "!duration-0 !delay-0" : ""}`}
      />
    </section>
  );
}

export { RETURN_KEY };
