import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import FaqItem from "@/components/FaqItem";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { landings, projects, site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return landings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = landings.find((l) => l.slug === slug);
  if (!page) return {};
  return {
    title: { absolute: `${page.title} | ${site.name}` },
    description: page.description,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `${site.url}/services/${page.slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const page = landings.find((l) => l.slug === slug);
  if (!page) notFound();

  const proof = page.projects.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  const others = landings.filter((l) => l.slug !== page.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.keyword,
        description: page.description,
        provider: { "@id": `${site.url}/#business` },
        areaServed: [{ "@type": "City", name: site.city }, { "@type": "Country", name: site.country }],
        url: `${site.url}/services/${page.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: page.keyword, item: `${site.url}/services/${page.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="main">
        <section className="bg-ink pb-16 pt-32 text-white sm:pt-40">
          <div className="container-x max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/#services" className="hover:text-white">Services</Link>
            </nav>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">{page.h1}</h1>
            <div aria-hidden="true" className="my-6 h-px w-14 bg-gold" />
            <p className="text-lg leading-relaxed text-white/80">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contact" variant="gold">Get a Free Quote</Button>
              <Button href={whatsappLink(`Hello ${site.name.split(" ")[0]}, I found you through your page on ${page.keyword.toLowerCase()}. I would like to discuss a project.`)} variant="outlineLight">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-x">
            <h2 className="h2">What you get</h2>
            <dl className="mt-8 grid border-t border-slate-200 sm:grid-cols-2 sm:gap-x-12">
              {page.points.map((p) => (
                <div key={p.title} className="border-b border-slate-200 py-6">
                  <dt className="font-serif text-xl font-semibold">{p.title}</dt>
                  <dd className="mt-2 text-slate-600">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {proof.length > 0 && (
          <section className="section bg-[#EEF0F2]">
            <div className="container-x">
              <h2 className="h2">Related work</h2>
              <ul className="mt-8 divide-y divide-slate-300 border-y border-slate-300">
                {proof.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-6">
                      <span className="font-serif text-lg font-semibold group-hover:text-brand">
                        {p.name}
                        {p.concept && <span className="ml-2 text-sm font-normal text-slate-500">(concept)</span>}
                      </span>
                      <span className="text-slate-600">{p.summary}</span>
                      <span className="text-sm font-semibold text-brand">Case study &rarr;</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
            <h2 className="h2">Common questions</h2>
            <div className="border-t border-slate-200">
              {page.faqs.map((f) => (
                <FaqItem key={f.q} {...f} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink py-16 text-white">
          <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold">Tell me about your project.</h2>
              <p className="mt-2 text-white/70">I reply within 24 hours with next steps and a written quote.</p>
            </div>
            <Button href="/#contact" variant="gold">Request a Quote</Button>
          </div>
        </section>

        <nav aria-label="Other services" className="container-x py-12">
          <h2 className="text-sm font-bold">Other services</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {others.map((l) => (
              <li key={l.slug}>
                <Link href={`/services/${l.slug}`} className="text-sm text-brand hover:underline">{l.keyword}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
