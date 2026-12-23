import SocialLinks from "./SocialLinks";
import { recruiterNote, resume, site } from "@/data/site";

/**
 * "If you're hiring, here's the short version."
 * A short letter in your own words on the left, the plain facts on the right.
 */
export default function RecruiterNote() {
  const n = recruiterNote;

  return (
    <section id="about" className="relative scroll-mt-16 pt-24 sm:pt-32" aria-labelledby="note-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pr-28">
        {/* the letter */}
        <div>
          <h2 id="note-title" className="max-w-xl text-[length:clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em]">
            {n.heading}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-[18px] leading-[1.7] text-fg/85">
            {n.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          {n.signature && (
            <p className="mt-6 -rotate-2 font-hand text-[2.6rem] leading-none text-[#C9702A] dark:text-[#F0A860]">{n.signature}</p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={resume.url} target="_blank" rel="noopener" className="font-semibold underline decoration-[#C9702A] decoration-2 underline-offset-[6px] hover:text-[#C9702A]">
              Download my résumé (PDF)
            </a>
          </div>
        </div>

        {/* the facts */}
        <div className="lg:pt-3">
          <dl className="border-t-2 border-fg">
            {n.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-fg/60">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <SocialLinks className="mt-7" />
          <p className="mt-4 text-[15px] text-fg/75">
            Or write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-fg underline underline-offset-4">{site.email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
