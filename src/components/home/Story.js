"use client";

import { useEffect, useRef, useState } from "react";
import { resume, story } from "@/data/site";

// The colour of the glow behind the year, one per timeline entry (it shifts as you scroll).
const GLOWS = ["#C98A3A", "#9FAE6A", "#7FA88E", "#5E93A8", "#8A79B4", "#B9705E"];

// Dust specks floating in the light. Positions come from a fixed formula, rounded to 2 decimals and
// stored as text, so the server and the browser produce exactly the same values (no hydration error).
const r2 = (n) => Math.round(n * 100) / 100;
const SPECKS = Array.from({ length: 46 }, (_, k) => {
  // A small whole-number hash: gives the same "random" number in every browser and on the server.
  const r = (n) => {
    let h = Math.imul(k + 1, 2654435761) ^ Math.imul(n + 7, 1597334677);
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    return ((h ^ (h >>> 16)) >>> 0) % 10000 / 10000;
  };
  const left = r2(r(1) * 100);
  const top = r2(r(2) * 100);
  const angle = Math.round(Math.atan2(Math.round(top - 35), Math.round(left - 28)) * (180 / Math.PI) + 90); // streaks point away from the light
  return {
    left: `${left}%`,
    top: `${top}%`,
    height: `${Math.round(5 + r(3) * 14)}px`,
    rotate: `${angle}deg`,
    delay: `${r2(-r(4) * 9)}s`,
    dx: `${Math.round((r(5) - 0.5) * 30)}px`,
    dy: `${Math.round((r(6) - 0.5) * 30)}px`,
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
              className="flex flex-col items-center transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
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
              left: s.left,
              top: s.top,
              height: s.height,
              rotate: s.rotate,
              animationDelay: s.delay,
              "--dx": s.dx,
              "--dy": s.dy,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 lg:grid-cols-2 lg:pr-28">
        {/* left: stays in view */}
        <div className="pt-28 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-0">
          <p className="flex flex-wrap items-center gap-3 text-2xl font-extrabold sm:text-3xl">
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#C9702A] dark:bg-[#F0A860]" />
            <span className="text-[#C9702A] dark:text-[#F0A860]">My story</span>
            <span aria-hidden="true" className="text-fg/30">/</span>
            <span
              className={`rounded-full px-4 py-1.5 text-base font-bold text-white transition-colors duration-500 sm:text-lg ${
                now.type === "Education" ? "bg-[#3E7FC1]" : "bg-[#3F9F52]"
              }`}
            >
              {now.type}
            </span>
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
          <a
            href={resume.url}
            target="_blank"
            rel="noopener"
            className="mt-8 w-fit font-semibold underline decoration-[#C9702A] decoration-2 underline-offset-[6px] hover:text-[#C9702A]"
          >
            The full story is in my résumé (PDF)
          </a>
        </div>

        {/* right: the timeline */}
        <ol className="relative border-l border-fg/25 pb-[35vh] pt-[8vh] lg:ml-6 lg:pt-[42vh]">
          {story.map((s, i) => {
            const on = i === active;
            const firstOfGroup = i === 0 || story[i - 1].type !== s.type;
            const edu = s.type === "Education";
            return (
              <li
                key={s.role}
                ref={(el) => (items.current[i] = el)}
                data-index={i}
                className="relative py-[9vh] pl-10"
              >
                {firstOfGroup && (
                  <h3
                    className={`-ml-10 mb-[7vh] flex items-baseline gap-4 pl-10 text-[length:clamp(1.6rem,2.4vw,2.1rem)] font-extrabold tracking-tight ${
                      edu ? "text-[#2F6FB0] dark:text-[#9CC4E8]" : "text-[#2F8A41] dark:text-[#9BE0A0]"
                    }`}
                  >
                    {s.type}
                    <span aria-hidden="true" className={`h-[3px] w-16 rounded-full ${edu ? "bg-[#3E7FC1]" : "bg-[#3F9F52]"}`} />
                  </h3>
                )}
                <div className={`relative transition-opacity duration-500 ${on ? "opacity-100" : "opacity-30"}`}>
                <span
                  aria-hidden="true"
                  className={`absolute -left-[calc(2.5rem+7px)] top-[1.6rem] h-3.5 w-3.5 rounded-full transition-all duration-500 ${
                    on
                      ? edu
                        ? "scale-100 bg-[#8FB5D6] shadow-[0_0_0_4px_rgba(143,181,214,0.25),0_0_18px_4px_rgba(143,181,214,0.55)]"
                        : "scale-100 bg-[#8FD694] shadow-[0_0_0_4px_rgba(143,214,148,0.25),0_0_18px_4px_rgba(143,214,148,0.55)]"
                      : "scale-0 bg-fg"
                  }`}
                />
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-fg/70">
                  {fmt(s.period)}
                  <span className="sr-only">, {s.type}</span>
                </p>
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
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
