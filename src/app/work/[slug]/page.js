import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ProjectMockup from "@/components/ProjectMockup";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ShareButtons from "@/components/ShareButtons";
import { projects, site } from "@/data/site";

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

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main id="main" className="pt-28 sm:pt-32">
        <article className="container-x pb-20">
          <Link href="/#work" className="text-sm font-medium text-brand hover:underline">
            &larr; Back to all work
          </Link>

          <header className="mt-6 max-w-3xl">
            {(project.concept || project.badge) && (
              <span className="mb-4 inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
                {project.concept ? "Concept project, not a real client" : project.badge}
              </span>
            )}
            <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              {project.name}
            </h1>
            <p className="lead">{project.summary}</p>
          </header>

          <div className="mt-6">
            <ShareButtons
              url={`${site.url}/work/${project.slug}`}
              text={`${project.name}: ${project.summary}`}
            />
          </div>

          <div className="mt-10">
            <ProjectMockup project={project} large />
          </div>

          {project.screens?.length > 0 && (
            <section className="mt-14" aria-labelledby="screens-title">
              <h2 id="screens-title" className="font-serif text-2xl font-semibold">Screens from the app</h2>
              <ul className="mt-6 flex snap-x gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6">
                {project.screens.map((s) => (
                  <li key={s.src} className="w-44 flex-none snap-start sm:w-auto">
                    <figure>
                      <Image
                        src={s.src}
                        alt={s.alt}
                        width={390}
                        height={844}
                        sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 176px"
                        className="h-auto w-full rounded-[1.4rem] border-4 border-ink shadow-lg"
                      />
                      <figcaption className="mt-2 text-center text-sm text-slate-600">{s.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.desktop?.length > 0 && (
            <section className="mt-14" aria-labelledby="desktop-title">
              <h2 id="desktop-title" className="font-serif text-2xl font-semibold">
                {project.screens?.length ? "Admin and web screens" : "Screens from the system"}
              </h2>
              <ul className="mt-6 grid gap-8 md:grid-cols-2">
                {project.desktop.map((s) => (
                  <li key={s.src}>
                    <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                      <div aria-hidden="true" className="flex gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      </div>
                      <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                      <figcaption className="border-t border-slate-100 px-4 py-2 text-sm text-slate-600">{s.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <dl className="mt-10 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Industry</dt>
              <dd className="mt-1 font-medium">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Client type</dt>
              <dd className="mt-1 font-medium">{project.clientType}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Technology</dt>
              <dd className="mt-1 font-medium">{project.tech.join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <section>
              <h2 className="font-serif text-2xl font-semibold">The problem</h2>
              <p className="mt-3 text-slate-600">{project.problem}</p>
              <h2 className="mt-8 font-serif text-2xl font-semibold">The solution</h2>
              <p className="mt-3 text-slate-600">{project.solution}</p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">Key features</h2>
              <ul className="mt-3 space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-slate-700">
                    <span aria-hidden="true" className="mt-1 text-brand">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-14 rounded-3xl bg-ink p-8 text-white sm:p-12">
            <h2 className="font-serif text-3xl font-semibold">
              Need a {project.industry.toLowerCase()} website like this?
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              Tell me about your business and I will send you a clear plan and quote.
            </p>
            <div className="mt-6">
              <Button href="/#contact" variant="light">Discuss Your Project</Button>
            </div>
          </div>
        </article>
      </main>
      <Footer />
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
      <WhatsAppFloat />
    </>
  );
}
