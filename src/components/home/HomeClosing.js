"use client";

import Link from "next/link";
import { useTheme } from "./ThemeProvider";
import { useNairobiTime } from "./TopNav";
import { doors, site, whatsappLink } from "@/data/site";

/** The closing panel: it slides up over the story with rounded corners, then the footer. */
export default function HomeClosing() {
  const { openQuote } = useTheme();
  const clock = useNairobiTime();
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative z-10 -mt-12 scroll-mt-16 rounded-t-[2.5rem] bg-panel shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.6)] transition-colors duration-500"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-10 sm:pt-28 lg:pr-28">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-fg/80">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-fg" /> Available for new work
        </p>
        <h2 id="contact-title" className="mt-4 text-[length:clamp(2.8rem,7.2vw,6.2rem)] font-bold leading-[0.98] tracking-[-0.045em]">
          Got a project?
          <span className="block text-sage">Let&rsquo;s build it together.</span>
        </h2>
        <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-fg/85">
          I&rsquo;m taking on new work: websites, web apps, Android apps and business systems. Tell me what you&rsquo;re
          building and I&rsquo;ll get back to you within a day.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={openQuote}
            className="group inline-flex items-center gap-4 rounded-full bg-[#202427] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 dark:bg-white dark:text-[#202427]"
          >
            Start a project
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202427] transition group-hover:translate-x-0.5 dark:bg-[#202427] dark:text-white">
              &rarr;
            </span>
          </button>
          <Link href="/#work" className="rounded-full border border-fg/30 px-6 py-3 text-sm font-semibold transition hover:border-fg">
            See my work
          </Link>
        </div>
        <p className="mt-6 text-sm text-fg/70">
          Or reach me directly:{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline-offset-4 hover:underline">WhatsApp</a>
          {" · "}
          <a href={`mailto:${site.email}`} className="font-semibold text-fg underline-offset-4 hover:underline">{site.email}</a>
          {" · "}
          <a href={`tel:${site.phoneRaw}`} className="font-semibold text-fg underline-offset-4 hover:underline">{site.phone}</a>
        </p>

        <footer className="mt-20 border-t border-fg/15 pt-12 text-sm">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
            <nav aria-label="Work">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-fg/70">Work</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 font-semibold sm:grid-cols-3">
                {doors.map((d) => (
                  <li key={d.key}>
                    <Link href={`/${d.slug}`} className="hover:text-sage">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Navigate">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-fg/70">Navigate</p>
              <ul className="mt-4 space-y-2 font-semibold">
                <li><Link href="/" className="hover:text-sage">Home</Link></li>
                <li><Link href="/#story" className="hover:text-sage">My story</Link></li>
                <li><Link href="/pricing" className="hover:text-sage">Pricing &amp; FAQ</Link></li>
                <li><Link href="/#contact" className="hover:text-sage">Contact</Link></li>
              </ul>
              <ul className="mt-5 flex gap-4 text-xs font-semibold text-fg/75">
                <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">LinkedIn</a></li>
                <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">GitHub</a></li>
              </ul>
            </nav>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-fg/70">Status</p>
              <ul className="mt-4 space-y-2 font-semibold">
                <li>Available for work</li>
                <li>{site.city}-based, worldwide</li>
                {clock && <li>Local time {clock.time}</li>}
              </ul>
            </div>
            <div className="lg:self-end">
              <a href="#top" className="text-xs font-semibold text-fg/80 hover:text-fg">
                Back to top &uarr;
              </a>
            </div>
          </div>
          <p className="mt-14 text-xs font-medium text-fg/70">
            &copy; {year} {site.name}. Designed and built by {site.name}.
          </p>
        </footer>
      </div>
    </section>
  );
}
