import Button from "./Button";
import { about, site, resume } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title" className="h2">{about.headline}</h2>
            <div className="mt-6 space-y-4 text-lg text-slate-600">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#contact">Discuss Your Project</Button>
              <Button href={resume.url} variant="secondary">Download résumé</Button>
              <Button href={site.linkedin} variant="secondary">LinkedIn</Button>
              <Button href={site.github} variant="secondary">GitHub</Button>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold">Experience</h3>
            <ol className="mt-4 border-t border-slate-200">
              {resume.experience.map((e) => (
                <li key={e.role + e.org} className="border-b border-slate-200 py-4">
                  <p className="font-semibold">
                    {e.role}, <span className="font-normal text-slate-700">{e.org}</span>
                  </p>
                  <p className="text-sm text-brand">{e.period}</p>
                  <p className="mt-1 text-sm text-slate-600">{e.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="mt-10 font-serif text-xl font-semibold">Education</h3>
            <div className="mt-4 border-y border-slate-200 py-4">
              <p className="font-semibold">{resume.education.degree}</p>
              <p className="mt-1 text-sm text-slate-600">{resume.education.detail}</p>
            </div>

            <h3 className="mt-10 font-serif text-xl font-semibold">Certifications</h3>
            <ul className="mt-4 border-t border-slate-200">
              {resume.certifications.map((c) => (
                <li key={c} className="border-b border-slate-200 py-3 text-sm text-slate-700">{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-16 font-serif text-xl font-semibold">Skills</h3>
        <dl className="mt-4 grid border-t border-slate-200 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
          {resume.skills.map((s) => (
            <div key={s.group} className="border-b border-slate-200 py-4">
              <dt className="text-sm font-bold">{s.group}</dt>
              <dd className="mt-1 text-sm text-slate-600">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
