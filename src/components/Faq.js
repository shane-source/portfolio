import SectionHeader from "./SectionHeader";
import FaqItem from "./FaqItem";
import { faqs } from "@/data/site";

export default function Faq() {
  // FAQ structured data can help your answers appear directly in Google results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
        <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions business owners often ask." />
        <div className="border-t border-slate-200">
          {faqs.map((f) => (
            <FaqItem key={f.q} {...f} />
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
