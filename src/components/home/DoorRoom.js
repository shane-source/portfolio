"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RETURN_KEY } from "./Doors";
import { ProjectLinks } from "./FeaturedWork";

function initials(name) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function AppIcon({ p }) {
  const from = p.theme?.from || "#3a3f44";
  const to = p.theme?.to || "#6b7177";
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] text-base font-bold text-white shadow-[0_6px_16px_-4px_rgba(0,0,0,0.5)]"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials(p.name)}
    </span>
  );
}

function Phone({ shot }) {
  return (
    <div className="relative mx-auto w-[min(15rem,60vw)] rounded-[2.6rem] bg-[#0d0f11] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/25">
      <span aria-hidden="true" className="absolute left-1/2 top-[14px] z-10 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      <div className="overflow-hidden rounded-[2.05rem] bg-black">
        <Image src={shot.src} alt={shot.alt} width={390} height={844} sizes="240px" className="h-auto w-full" />
      </div>
    </div>
  );
}

function Browser({ shot }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#0d0f11] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/20">
      <div aria-hidden="true" className="flex items-center gap-1.5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      <Image src={shot.src} alt={shot.alt} width={1440} height={900} sizes="(min-width: 1024px) 560px, 90vw" className="h-auto w-full" />
    </div>
  );
}

/** A little bar chart drawn with CSS, used for data projects that have no screenshot. */
function ChartSketch({ seed }) {
  const bars = Array.from({ length: 9 }, (_, k) => 30 + ((seed * 37 + k * 53) % 65));
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-md rounded-2xl bg-[#0d0f11] p-5 ring-1 ring-white/15">
      <div className="mb-4 flex gap-3">
        {[0, 1, 2].map((k) => (
          <div key={k} className="flex-1 rounded-lg bg-white/5 p-3">
            <div className="h-1.5 w-1/2 rounded bg-white/25" />
            <div className="mt-2 h-3 w-3/4 rounded bg-[#E0672C]/80" />
          </div>
        ))}
      </div>
      <div className="flex h-40 items-end gap-2">
        {bars.map((h, k) => (
          <div key={k} className="flex-1 rounded-t bg-gradient-to-t from-[#E0672C] to-[#F3A46F]" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ p, door, index }) {
  const flip = index % 2 === 1;
  const phone = door.key === "app" || (!p.desktop?.length && p.screens?.length);
  const shot = phone ? p.screens?.[0] : p.desktop?.[0] || p.cover;
  const label = `${door.label} · ${p.industry || "Data analysis"}`;
  const tags = p.tags || [];

  return (
    <article
      className="sticky mb-10 grid min-h-[min(36rem,78vh)] items-center gap-10 overflow-hidden rounded-[2rem] border border-white/[0.07] bg-surface p-7 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.5)] sm:p-12 lg:grid-cols-2"
      style={{ top: `${5.5 + index * 1.6}rem` }}
    >
      <div className={flip ? "lg:order-2" : ""}>
        <div className="flex items-center gap-4">
          {p.name ? <AppIcon p={p} /> : null}
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-fg/75">{label}</p>
        </div>
        <h2 className="mt-5 text-[length:clamp(2rem,3.4vw,2.8rem)] font-bold leading-tight tracking-tight">{p.name}</h2>
        {p.tagline && <p className="mt-1 font-medium text-fg/75">{p.tagline}</p>}
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-fg/85">{p.solution || p.text}</p>
        {tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-fg/25 px-3.5 py-1.5 text-xs font-semibold">
                {t}
              </li>
            ))}
          </ul>
        )}
        {p.highlights && (
          <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[15px] leading-snug text-fg/85 marker:text-[#C9702A]">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {p.slug ? (
          <div className="mt-7">
            <ProjectLinks p={p} />
          </div>
        ) : p.tech ? (
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-fg/80">
            <span aria-hidden="true">&#9656;</span> Built with {p.tech}
          </p>
        ) : null}
      </div>
      <div className={flip ? "lg:order-1" : ""}>
        {shot ? phone ? <Phone shot={shot} /> : <Browser shot={shot} /> : <ChartSketch seed={index + 1} />}
      </div>
    </article>
  );
}

/** The room behind a door: the title, a short intro, and project cards that stack as you scroll. */
export default function DoorRoom({ door, items }) {
  const router = useRouter();

  function back(e) {
    e.preventDefault();
    try {
      sessionStorage.setItem(RETURN_KEY, door.key);
    } catch {}
    router.push("/#work");
  }

  return (
    <main id="main" className="relative animate-fadein pb-32 pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <h1 className="text-[length:clamp(2.8rem,7vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.04em]">{door.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/80">{door.intro}</p>

        <div className="relative mt-14">
          {items.map((p, i) => (
            <ProjectCard key={p.slug || p.name} p={p} door={door} index={i} />
          ))}
        </div>
      </div>

      <a
        href="/#work"
        onClick={back}
        className="fixed bottom-6 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-sage/40 bg-[#2f3a33]/80 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition hover:bg-[#2f3a33] sm:left-8"
      >
        <span aria-hidden="true">&larr;</span> Back to the doors
      </a>
    </main>
  );
}
