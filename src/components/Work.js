import Link from "next/link";
import CenteredTitle from "./CenteredTitle";
import ProjectMockup from "./ProjectMockup";
import Icon from "./Icon";
import Button from "./Button";
import { projects, about } from "@/data/site";

const own = projects.filter((p) => !p.concept);
const concepts = projects.filter((p) => p.concept);

export default function Work() {
  return (
    <section id="work" className="section bg-[#EEF0F2]" aria-labelledby="work-title">
      <div className="container-x grid gap-12 lg:grid-cols-[2.3fr_1fr]">
        <div>
          <CenteredTitle id="work-title" title="Selected projects" />
          <p className="mx-auto mt-4 max-w-xl text-center text-slate-600">
            All of these are my own products, not client work. Open one to read the problem it solves and how it
            works.
          </p>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {own.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                <ProjectMockup project={p} />
                <p className="mt-4 text-center text-sm font-bold uppercase tracking-wide group-hover:text-brand">
                  {p.name}
                </p>
                <p className="text-center text-sm text-slate-600">{p.industry}</p>
              </Link>
            ))}
          </div>

          <h3 className="mt-16 text-center text-sm font-bold uppercase tracking-[0.2em]">
            Concept designs for other industries
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-600">
            These are not client projects. I designed them to show what I would build for each type of business.
          </p>
          <ul className="mt-6 grid border-t border-slate-300 sm:grid-cols-2 sm:gap-x-10">
            {concepts.map((p) => (
              <li key={p.slug} className="border-b border-slate-300">
                <Link href={`/work/${p.slug}`} className="group flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="font-semibold group-hover:text-brand">{p.name}</span>
                    <span className="ml-3 text-sm text-slate-500">{p.industry}</span>
                  </span>
                  <span className="text-sm font-semibold text-brand">View &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <aside className="self-start rounded-2xl bg-slate-200/70 p-8" aria-labelledby="about-quick-title">
          <CenteredTitle id="about-quick-title" title="About me" left />
          <ul className="mt-8 space-y-6">
            {about.facts.map((f) => (
              <li key={f.label} className="flex gap-4">
                <Icon name={f.icon} className="mt-0.5 h-5 w-5 flex-none text-ink" />
                <div>
                  <p className="text-sm font-bold">{f.label}</p>
                  <p className="text-sm text-slate-700">{f.value}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button href="/#contact" variant="dark" className="mt-8 w-full">Discuss Your Project</Button>
        </aside>
      </div>
    </section>
  );
}
