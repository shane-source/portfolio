import Image from "next/image";
import Link from "next/link";
import { projects, recruiterNote } from "@/data/site";

/** Read the case study, plus Live demo and Code when you have added those links in site.js. */
export function ProjectLinks({ p, caseStudy = true }) {
  const extra = [
    p.liveUrl && { href: p.liveUrl, label: "Try the live demo" },
    p.repoUrl && { href: p.repoUrl, label: "See the code" },
  ].filter(Boolean);
  if (!caseStudy && extra.length === 0) {
    return <p className="text-[15px] text-fg/70">The live demo and code are private for now. I&rsquo;m happy to walk you through them on a call.</p>;
  }
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {caseStudy && (
        <Link href={`/work/${p.slug}`} className="rounded-full bg-fg px-5 py-2.5 text-sm font-bold text-canvas transition hover:opacity-85">
          Read the case study
        </Link>
      )}
      {extra.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline decoration-2 underline-offset-[6px] hover:text-[#C9702A]">
          {l.label}
        </a>
      ))}
    </div>
  );
}

/** "Three I'd show you first": the projects laid out like pages of a magazine, image and text side by side. */
export default function FeaturedWork() {
  const items = recruiterNote.featured.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  return (
    <section className="relative pt-24 sm:pt-28" aria-labelledby="featured-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:pr-28">
        <h2 id="featured-title" className="max-w-2xl text-[length:clamp(2rem,4vw,3.2rem)] font-bold leading-tight tracking-[-0.03em]">
          Don&rsquo;t want to open the doors? <span className="text-sage">Here are three I&rsquo;d show you first.</span>
        </h2>

        <div className="mt-14 space-y-20 sm:space-y-28">
          {items.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <Link
                href={`/work/${p.slug}`}
                className={`group block overflow-hidden rounded-2xl p-2.5 lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                style={{ background: p.theme?.from || "#333" }}
              >
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="h-auto w-full rounded-xl transition duration-700 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="lg:col-span-5">
                <p className="text-[15px] font-semibold text-fg/60">{p.industry}</p>
                <h3 className="mt-1 text-[length:clamp(2rem,3vw,2.6rem)] font-bold leading-tight tracking-tight">{p.name}</h3>
                <p className="mt-2 text-lg font-medium text-fg/80">{p.tagline}</p>
                {p.highlights && (
                  <>
                    <p className="mt-6 font-bold">The parts I&rsquo;m proudest of</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-fg/85 marker:text-[#C9702A]">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </>
                )}
                <p className="mt-5 text-[15px] text-fg/70">
                  <span className="font-semibold text-fg/85">Built with</span> {p.tech.join(", ")}
                </p>
                <div className="mt-7">
                  <ProjectLinks p={p} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
