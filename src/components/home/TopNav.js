"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../Icon";
import { homeNav, site } from "@/data/site";
import { useTheme } from "./ThemeProvider";

/** Nairobi time, refreshed every half minute: { time: "10:35pm", date: "31 October, 2026" }. */
export function useNairobiTime() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  const tz = { timeZone: "Africa/Nairobi" };
  const time = now
    .toLocaleTimeString("en-GB", { ...tz, hour: "numeric", minute: "2-digit", hour12: true })
    .replace(/\s/g, "")
    .toLowerCase();
  const day = now.toLocaleDateString("en-GB", { ...tz, day: "numeric", month: "long" });
  const year = now.toLocaleDateString("en-GB", { ...tz, year: "numeric" });
  return { time, date: `${day}, ${year}` };
}

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const clock = useNairobiTime();
  const { dark, toggle, openQuote } = useTheme();
  const path = usePathname();

  const isActive = (href) => (href === "/" ? path === "/" : !href.includes("#") && path === href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-canvas/80 backdrop-blur-md transition-colors duration-500">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-10 lg:pr-10" aria-label="Main">
        <Link href="/" className="text-base font-bold tracking-tight lg:hidden">
          {site.name}
        </Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {homeNav.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`text-[14px] font-semibold tracking-tight transition-colors ${
                  isActive(l.href)
                    ? "text-fg underline decoration-2 underline-offset-[6px]"
                    : "text-fg/80 hover:text-fg"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 sm:flex">
          {clock && (
            <p className="hidden rounded-full border border-line px-4 py-1.5 text-[12px] font-medium text-muted xl:block">
              Local time <span className="mx-1 font-bold text-fg">{clock.time}</span>·<span className="ml-1">{clock.date}</span>
            </p>
          )}
          <button
            type="button"
            onClick={toggle}
            aria-pressed={dark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-full border border-line px-4 py-1.5 text-[13px] font-semibold transition hover:border-fg"
          >
            {dark ? "Lights on" : "Lights off"}
          </button>
          <button
            type="button"
            onClick={() => openQuote("hire")}
            className="rounded-full bg-[#C9702A] px-4 py-1.5 text-[13px] font-bold text-white transition hover:bg-[#B5621F]"
          >
            Hire me
          </button>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={dark}
          className="ml-auto rounded-full border border-line px-3 py-1 text-xs font-semibold sm:hidden"
        >
          {dark ? "Lights on" : "Lights off"}
        </button>
        <button
          type="button"
          className="rounded-lg p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="home-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>
      {open && (
        <ul id="home-menu" className="border-t border-line bg-canvas px-5 py-3 lg:hidden">
          {homeNav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold hover:bg-surface">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="px-3 py-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openQuote("hire");
              }}
              className="w-full rounded-full bg-[#C9702A] px-4 py-3 font-bold text-white"
            >
              Hire me
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
