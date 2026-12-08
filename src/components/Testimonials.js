import SectionHeader from "./SectionHeader";
import { testimonials, clientExpectations } from "@/data/site";

/** Shows real testimonials when you add them to site.js.
    Until then it shows an honest "what you can expect" section. */
export default function Testimonials() {
  const hasReal = testimonials.length > 0;

  return (
    <section className="section bg-white" aria-labelledby="testimonials-title">
      <div className="container-x">
        <SectionHeader
          id="testimonials-title"
          eyebrow={hasReal ? "Client feedback" : "What you will get"}
          title={hasReal ? "What clients say." : "What working with me looks like."}
          text={hasReal ? undefined : "I am building my client portfolio. Real testimonials will appear here once projects are delivered."}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {hasReal
            ? testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-slate-200 p-6">
                  <blockquote className="text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-slate-500">, {t.role}</span>
                  </figcaption>
                </figure>
              ))
            : clientExpectations.map((c) => (
                <div key={c.title} className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="mt-2 text-slate-600">{c.text}</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
