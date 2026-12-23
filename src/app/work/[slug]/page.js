import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ThemeShell from "@/components/home/ThemeShell";
import HomeClosing from "@/components/home/HomeClosing";
import HireButtons from "@/components/home/HireButtons";
import { ProjectLinks } from "@/components/home/FeaturedWork";
import ProjectMockup from "@/components/ProjectMockup";
import ShareButtons from "@/components/ShareButtons";
import { doors, projects, resume, site } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.industry} case study${project.concept ? " (concept project)" : ""}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary, url: `${site.url}/work/${project.slug}` },
  };
}

function H2({ children, id }) {
  return (
    <h2 id={id} className="text-[length:clamp(1.7rem,2.6vw,2.2rem)] font-bold leading-tight tracking-tight">
      {children}
    </h2>
  );
}

/** A case study written like an article: what it is, why, how it's built, and what it looks like. */
export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const door = doors.find((d) => d.projects.includes(project.slug));
  const own = projects.filter((p) => !p.concept);
  const idx = own.findIndex((p) => p.slug === project.slug);
  const next = idx >= 0 ? own[(idx + 1) % own.length] : null;
  const platform =
    project.screens?.length && !project.desktop?.length ? "Mobile app" : project.screens?.length ? "Mobile app and web dashboard" : "Web application";

  return (
    <ThemeShell>
      <main id="main" className="pb-28 pt-24 sm:pt-28">
        <article className="mx-auto max-w-6xl px-5 sm:px-10">
          <nav aria-label="Breadcrumb" className="text-[15px] text-fg/70">
            <Link href="/#work" className="underline-offset-4 hover:text-fg hover:underline">All work</Link>
            {door && (
              <>
                <span className="mx-2">/</span>
                <Link href={`/${door.slug}`} className="underline-offset-4 hover:text-fg hover:underline">{door.title}</Link>
              </>
            )}
          </nav>

          {/* title */}
          <header className="mt-8 max-w-3xl">
            <p className="text-[15px] font-semibold text-fg/60">
              {project.industry}
              {project.concept ? ", concept project (not a real client)" : ", my own product"}
            </p>
            <h1 className="mt-2 text-[length:clamp(2.8rem,7vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.045em]">{project.name}</h1>
            {project.tagline && <p className="mt-4 text-xl font-semibold text-sage sm:text-2xl">{project.tagline}</p>}
          </header>

          {/* cover */}
          <div className="mt-10 overflow-hidden rounded-2xl p-2.5 sm:p-3.5" style={{ background: project.theme?.from || "#333" }}>
            {project.cover ? (
              <Image src={project.cover.src} alt={project.cover.alt} width={1600} height={1000} priority sizes="(min-width: 1152px) 1100px, 94vw" className="h-auto w-full rounded-xl" />
            ) : (
              <div className="rounded-xl bg-white p-4">
                <ProjectMockup project={project} large />
              </div>
            )}
          </div>

          {/* body + side notes */}
          <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
            <div className="max-w-2xl space-y-14 text-[18px] leading-[1.75] text-fg/85">
              <section aria-labelledby="why-title">
                <H2 id="why-title">Why I built it</H2>
                <p className="mt-4">{project.problem}</p>
              </section>

              <section aria-labelledby="what-title">
                <H2 id="what-title">What it does</H2>
                <p className="mt-4">{project.solution}</p>
                <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-[#C9702A]">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </section>

              {project.highlights && (
                <section aria-labelledby="how-title">
                  <H2 id="how-title">The engineering behind it</H2>
                  <p className="mt-4">If you&rsquo;re a developer or hiring one, these are the parts worth asking me about:</p>
                  <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-[#C9702A]">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <dl className="border-t-2 border-fg text-[15px]">
                {[
                  ["Platform", platform],
                  ["My role", project.concept ? "Concept design and build" : "Designed and built it, front to back"],
                  ["Built with", project.tech.join(", ")],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-line py-4">
                    <dt className="text-fg/60">{k}</dt>
                    <dd className="mt-1 font-semibold leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <ProjectLinks p={project} caseStudy={false} />
              </div>
            </aside>
          </div>

          {/* phone screens */}
          {project.screens?.length > 0 && (
            <section className="mt-24" aria-labelledby="screens-title">
              <H2 id="screens-title">Screens from the app</H2>
              <ul className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
                {project.screens.map((s) => (
                  <li key={s.src} className="w-48 flex-none snap-start sm:w-52">
                    <figure>
                      <div className="rounded-[2rem] bg-[#0d0f11] p-[7px]">
                        <Image src={s.src} alt={s.alt} width={390} height={844} sizes="208px" className="h-auto w-full rounded-[1.6rem]" />
                      </div>
                      <figcaption className="mt-3 text-center text-[15px] text-fg/75">{s.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* desktop screens */}
          {project.desktop?.length > 0 && (
            <section className="mt-24" aria-labelledby="desktop-title">
              <H2 id="desktop-title">{project.screens?.length ? "The admin and web side" : "Inside the system"}</H2>
              <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
                {project.desktop.map((s) => (
                  <li key={s.src}>
                    <figure>
                      <div className="overflow-hidden rounded-xl border border-line">
                        <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                      </div>
                      <figcaption className="mt-3 text-[15px] text-fg/75">{s.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ending */}
          <section className="mt-24 grid gap-10 border-t-2 border-fg pt-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="max-w-lg text-[length:clamp(1.7rem,2.8vw,2.4rem)] font-bold leading-tight tracking-tight">
                Hiring, or want something like this built? I&rsquo;d like to hear about it.
              </p>
              <div className="mt-7">
                <HireButtons />
              </div>
              <a href={resume.url} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold underline decoration-[#C9702A] decoration-2 underline-offset-[6px]">
                Download my résumé (PDF)
              </a>
            </div>
            {next && next.slug !== project.slug && (
              <Link href={`/work/${next.slug}`} className="group block">
                <p className="text-[15px] font-semibold text-fg/60">Next project</p>
                <p className="mt-1 text-3xl font-bold tracking-tight group-hover:underline group-hover:decoration-[#C9702A] group-hover:underline-offset-8">{next.name}</p>
                <p className="mt-1 text-fg/75">{next.tagline || next.industry}</p>
                {next.cover && (
                  <div className="mt-5 overflow-hidden rounded-xl" style={{ background: next.theme?.from || "#333" }}>
                    <Image src={next.cover.src} alt="" width={1600} height={1000} sizes="40vw" className="h-auto w-full transition duration-700 group-hover:scale-[1.02]" />
                  </div>
                )}
              </Link>
            )}
          </section>

          <div className="mt-14">
            <ShareButtons url={`${site.url}/work/${project.slug}`} text={`${project.name}: ${project.summary}`} />
          </div>
        </article>
      </main>
      <HomeClosing />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CreativeWork",
                name: project.name,
                about: project.industry,
                description: project.summary,
                creator: { "@id": `${site.url}/#person` },
                keywords: project.tech.join(", "),
                url: `${site.url}/work/${project.slug}`,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                  { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
                  { "@type": "ListItem", position: 3, name: project.name, item: `${site.url}/work/${project.slug}` },
                ],
              },
            ],
          }),
        }}
      />
    </ThemeShell>
  );
}
