"use client";

import Link from "next/link";
import ContactPanel from "./ContactPanel";
import SocialLinks from "./SocialLinks";
import Icon from "../Icon";
import { useNairobiTime } from "./TopNav";
import { doors, resume, site, whatsappLink } from "@/data/site";

/** The closing panel: it slides up over the story with rounded corners, then the footer. */
export default function HomeClosing() {
  const clock = useNairobiTime();
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative z-10 -mt-12 scroll-mt-16 rounded-t-[2.5rem] bg-panel shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.6)] transition-colors duration-500"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-10 sm:pt-28 lg:pr-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* left: the words and the quick ways to reach me */}
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-fg/80">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#3F9F52]" /> Available for new work
            </p>
            <h2 id="contact-title" className="mt-4 text-[length:clamp(2.6rem,4.4vw,4.3rem)] font-bold leading-[1] tracking-[-0.045em]">
              Got a project?
              <span className="block text-sage">Let&rsquo;s build it together.</span>
            </h2>
            <p className="mt-7 max-w-md text-lg font-medium leading-relaxed text-fg/85">
              Tell me what you&rsquo;re building, or about the role you&rsquo;re hiring for. I read every message myself and reply within a day.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0b3d1f] transition hover:brightness-105"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp me
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 rounded-full border border-fg/30 px-5 py-3 text-sm font-bold transition hover:border-fg">
                <Icon name="mail" className="h-4 w-4" /> Email me
              </a>
              <a href={`tel:${site.phoneRaw}`} className="inline-flex items-center gap-2.5 rounded-full border border-fg/30 px-5 py-3 text-sm font-bold transition hover:border-fg">
                <Icon name="phone" className="h-4 w-4" /> Call {site.phone}
              </a>
            </div>
            <SocialLinks className="mt-3" />

            <dl className="mt-10 max-w-md space-y-3 text-[15px]">
              <div className="flex gap-4">
                <dt className="w-20 flex-none text-fg/60">Email</dt>
                <dd><a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">{site.email}</a></dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-20 flex-none text-fg/60">Based in</dt>
                <dd className="font-semibold">{site.location}{clock ? `, where it's ${clock.time} now` : ""}</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-20 flex-none text-fg/60">Résumé</dt>
                <dd><a href={resume.url} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">Download the PDF</a></dd>
              </div>
            </dl>
          </div>

          {/* right: the form */}
          <ContactPanel />
        </div>

        <footer className="mt-20 border-t border-fg/15 pt-12 text-sm">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
            <nav aria-label="Work">
              <p className="text-lg font-extrabold uppercase tracking-[0.14em] text-[#C9702A] dark:text-[#F0A860]">Work</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 font-semibold sm:grid-cols-3">
                {doors.map((d) => (
                  <li key={d.key}>
                    <Link href={`/${d.slug}`} className="hover:text-sage">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Navigate">
              <p className="text-lg font-extrabold uppercase tracking-[0.14em] text-[#C9702A] dark:text-[#F0A860]">Navigate</p>
              <ul className="mt-4 space-y-2 font-semibold">
                <li><Link href="/" className="hover:text-sage">Home</Link></li>
                <li><Link href="/#story" className="hover:text-sage">My story</Link></li>
                <li><Link href="/pricing" className="hover:text-sage">Pricing &amp; FAQ</Link></li>
                <li><Link href="/#contact" className="hover:text-sage">Contact</Link></li>
              </ul>
              <ul className="mt-5 flex gap-5 font-semibold">
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-sage">
                    <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-sage">
                    <Icon name="github" className="h-4 w-4" /> GitHub
                  </a>
                </li>
              </ul>
            </nav>
            <div>
              <p className="text-lg font-extrabold uppercase tracking-[0.14em] text-[#C9702A] dark:text-[#F0A860]">Status</p>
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
