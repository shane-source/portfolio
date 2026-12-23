"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import RoleFlip from "./RoleFlip";
import HeroPhoto from "./HeroPhoto";
import { useTheme } from "./ThemeProvider";
import { hero, resume, site } from "@/data/site";

/** The small dark chip on the photo. It opens your résumé. */
function ResumeChip() {
  return (
    <a
      href={resume.url}
      target="_blank"
      rel="noopener"
      className="absolute left-[8%] top-[74%] rounded-full border border-white/25 bg-[#202427]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-[#202427]"
    >
      {hero.photoTag}
    </a>
  );
}

export default function HomeHero() {
  const { openQuote, dark } = useTheme();

  // Which role (and photo) is showing. It moves on every few seconds, and also when the cord is pulled.
  const [i, setI] = useState(0);
  const timer = useRef(null);
  const next = useCallback(() => {
    setI((n) => (n + 1) % hero.roles.length);
    clearInterval(timer.current);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer.current = setInterval(() => setI((n) => (n + 1) % hero.roles.length), 2800);
    }
  }, []);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer.current = setInterval(() => setI((n) => (n + 1) % hero.roles.length), 2800);
    }
    return () => clearInterval(timer.current);
  }, []);

  // Pulling the cord flips to the next role and photo. (The first second is skipped, when the saved theme loads.)
  const ready = useRef(false);
  useEffect(() => {
    const t = setTimeout(() => (ready.current = true), 1000);
    return () => clearTimeout(t);
  }, []);
  const firstDark = useRef(true);
  useEffect(() => {
    if (firstDark.current) {
      firstDark.current = false;
      return;
    }
    if (ready.current) next();
  }, [dark, next]);

  const photoAlt = `${site.name}, full-stack engineer in ${site.city}`;

  return (
    <section className="relative flex min-h-[100svh] flex-col pt-16" aria-labelledby="hero-title">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-end gap-10 px-5 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:pr-28">
        <div className="self-center pb-10 pt-12 lg:pb-24">
          <p className="flex items-center gap-2 text-[13px] font-medium text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-fg/70" />
            {hero.tag}
          </p>
          <h1 id="hero-title" className="mt-5 text-[length:clamp(2.5rem,4.1vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {hero.greeting}
            <span className="sr-only"> Full-stack engineer and web developer in {site.city}, {site.country}.</span>
          </h1>
          <p aria-hidden="true" className="text-[length:clamp(2.5rem,4.1vw,4.4rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-fg/40 transition-colors duration-700 dark:text-fg/90">
            I am a
          </p>
          <RoleFlip roles={hero.roles} index={i} />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openQuote("project")}
              className="group inline-flex items-center gap-4 rounded-full bg-[#202427] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 dark:bg-white dark:text-[#202427]"
            >
              Start a project
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202427] transition group-hover:translate-x-0.5 dark:bg-[#202427] dark:text-white">
                &rarr;
              </span>
            </button>
            <Link
              href="/#work"
              className="rounded-full border border-transparent px-5 py-3 text-sm font-semibold text-fg/80 transition hover:text-fg dark:border-line"
            >
              See my work
            </Link>
          </div>
          {/* for recruiters: open to work and the résumé, right under the buttons */}
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-fg/75">
            Open to full-time roles and freelance work.{" "}
            <a href={resume.url} target="_blank" rel="noopener" className="font-semibold text-fg underline decoration-[#C9702A] decoration-2 underline-offset-4">
              Grab my résumé
            </a>
            .
          </p>
        </div>

        {/* phones and tablets: the photo sits under the text */}
        <div className="relative mx-auto w-full max-w-[22rem] lg:hidden">
          <HeroPhoto photos={hero.photos} index={i} alt={photoAlt} sizes="22rem" />
          <ResumeChip />
        </div>
      </div>

      {/* wide screens: the photo stands on the bottom line, right of the text */}
      <div className="pointer-events-none absolute bottom-[3.6rem] right-[8vw] top-0 hidden items-end lg:flex">
        <div className="pointer-events-auto relative w-[min(32vw,calc((100svh-12.5rem)*0.68))]">
          <HeroPhoto photos={hero.photos} index={i} alt={photoAlt} sizes="32vw" />
          <ResumeChip />
        </div>
      </div>

      {/* bottom row */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10 lg:pr-28">
        <div className="flex items-center justify-between border-t border-line py-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          <span className="flex items-center gap-2">{hero.bottomRow[0]}</span>
          <span className="hidden sm:inline">{hero.bottomRow[1]}</span>
          <a href="#work" className="hover:text-fg">
            {hero.bottomRow[2]} &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
