import Link from "next/link";
import { site, navLinks, landings } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-ink text-slate-400">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold text-white">{site.brand}</p>
          <p className="mt-2 text-sm">Full-stack engineer in {site.location}, working with businesses across Kenya and worldwide.</p>
          <div className="mt-4 flex gap-4 text-sm">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          </div>
        </div>
        <nav aria-label="Services">
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {landings.map((l) => (
              <li key={l.slug}>
                <Link href={`/services/${l.slug}`} className="hover:text-white">{l.keyword}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-white">On this site</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
            <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-semibold text-white">Get in touch</p>
          <a href={`mailto:${site.email}`} className="mt-3 block hover:text-white">{site.email}</a>
          <a href={`tel:${site.phoneRaw}`} className="mt-2 block hover:text-white">{site.phone}</a>
          <p className="mt-2">{site.location}</p>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs">
        &copy; {new Date().getFullYear()} {site.brand}. All rights reserved.
      </div>
    </footer>
  );
}
