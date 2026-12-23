"use client";

import { useEffect, useRef, useState } from "react";
import { story } from "@/data/site";

// The colour of the glow behind the year, one per timeline entry (it shifts as you scroll).
const GLOWS = ["#C98A3A", "#9FAE6A", "#7FA88E", "#5E93A8", "#8A79B4", "#B9705E"];

// Dust specks floating in the light. Positions come from a fixed formula so server and browser agree.
const SPECKS = Array.from({ length: 46 }, (_, k) => {
  const r = (n) => ((Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  const left = r(1) * 100;
  const top = r(2) * 100;
  const angle = Math.atan2(top - 35, left - 28) * (180 / Math.PI) + 90; // streaks point away from the light
  return {
    left,
    top,
    angle,
    len: 5 + r(3) * 14,
    delay: -r(4) * 9,
    dx: `${(r(5) - 0.5) * 30}px`,
    dy: `${(r(6) - 0.5) * 30}px`,
  };
});

const fmt = (period) => period.toUpperCase().replace(/\s[–-]\s/g, " — ");
const pad = (n) => String(n).padStart(2, "0");

/** A year whose digits roll up and down like a mechanical counter. */
function RollingYear({ value }) {
  return (
    <span className="inline-flex" aria-label={String(value)}>
      {String(value)
        .split("")
        .map((d, k) => (
          <span key={k} aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
              style={{ transform: `translateY(-${Number(d)}em)` }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block h-[1em] leading-[1em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        ))}
    </span>
  );
}

function Clock() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 5.5V10l3 2" strokeLinecap="round" />
    </svg>
  );
}

export default function Story() {
  const [active, setActive] = useState(0);
  const items = useRef([]);
  const now = story[active];

  // Whichever entry crosses the middle of the screen becomes the active one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="story" className="relative" aria-labelledby="story-title">
      {/* light and dust: stays on screen while the section scrolls */}
      <div aria-hidden="true" className="pointer-events-none sticky top-0 -mb-[100vh] h-screen overflow-hidden">
        {GLOWS.map((c, k) => (
          <div
            key={c}
            className="absolute inset-0 transition-opacity duration-[1200ms]"
            style={{
              opacity: k === active % GLOWS.length ? 1 : 0,
              background: `radial-gradient(60% 70% at 26% 32%, ${c}55, transparent 70%), radial-gradient(45% 60% at 85% 80%, #5E93A822, transparent 70%)`,
            }}
          />
        ))}
        {SPECKS.map((s, k) => (
          <span
            key={k}
            className="absolute block w-px rounded-full bg-fg/60 animate-drift"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              height: `${s.len}px`,
              rotate: `${s.angle}deg`,
              animationDelay: `${s.delay}s`,
              "--dx": s.dx,
              "--dy": s.dy,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 lg:grid-cols-2 lg:pr-28">
        {/* left: stays in view */}
        <div className="pt-28 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-0">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-fg/80">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-fg/80" /> My story
          </p>
          <h2 id="story-title" className="mt-2 text-[length:clamp(2.2rem,4vw,3.4rem)] font-bold leading-tight tracking-[-0.03em]">
            Let&rsquo;s go back in time.
          </h2>
          <p className="mt-4 text-[length:clamp(5.5rem,13vw,11rem)] font-bold leading-none tracking-[-0.05em]">
            <RollingYear value={now.year} />
          </p>
          <p className="mt-6 font-mono text-[13px] font-bold tracking-[0.14em] text-fg/85">{fmt(now.period)}</p>
          <div className="mt-4 flex items-center gap-3 font-mono text-[13px] font-bold text-fg/85">
            <Clock />
            <span>
              {pad(active + 1)} <span className="text-fg/50">/ {pad(story.length)}</span>
            </span>
            <span aria-hidden="true" className="relative ml-2 h-px w-40 bg-fg/20">
              <span
                className="absolute inset-y-0 left-0 bg-fg transition-[width] duration-700"
                style={{ width: `${((active + 1) / story.length) * 100}%` }}
              />
            </span>
          </div>
        </div>

        {/* right: the timeline */}
        <ol className="relative border-l border-fg/25 pb-[35vh] pt-[8vh] lg:ml-6 lg:pt-[42vh]">
          {story.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.role}
                ref={(el) => (items.current[i] = el)}
                data-index={i}
                className={`relative py-[9vh] pl-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-30"}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-[calc(9vh+1.6rem)] h-3.5 w-3.5 rounded-full transition-all duration-500 ${
                    on ? "scale-100 bg-[#8FD694] shadow-[0_0_0_4px_rgba(143,214,148,0.25),0_0_18px_4px_rgba(143,214,148,0.55)]" : "scale-0 bg-fg"
                  }`}
                />
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-fg/70">{fmt(s.period)}</p>
                <h3 className="mt-1.5 text-[length:clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight tracking-tight">{s.role}</h3>
                <p className="mt-0.5 font-medium text-fg/75">{s.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[15px] text-fg/85">
                      <span aria-hidden="true">&ndash;</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
