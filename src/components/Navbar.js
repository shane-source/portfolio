"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "./Button";
import Icon from "./Icon";
import { site, navLinks } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-gold font-serif text-sm font-semibold text-gold">
            {initials}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold uppercase tracking-[0.15em]">{site.brand}</span>
            <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/60">Full-stack engineer</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm font-medium text-white/70 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="/#contact" variant="gold" className="!px-5 !py-2.5">Start a Project</Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink md:hidden">
          <ul className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-medium hover:bg-white/10"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button href="/#contact" variant="gold" className="w-full" onClick={() => setOpen(false)}>
                Start a Project
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
