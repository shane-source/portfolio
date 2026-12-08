import Link from "next/link";
import ProjectMockup from "./ProjectMockup";

export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:shadow-xl hover:shadow-slate-900/5">
      <ProjectMockup project={project} />
      <div className="flex flex-1 flex-col p-3 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">{project.industry}</span>
          {(project.concept || project.badge) && (
            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              {project.concept ? "Concept Project" : project.badge}
            </span>
          )}
        </div>
        <h3 className="mt-2 font-serif text-xl font-semibold">{project.name}</h3>
        <p className="mt-2 flex-1 text-slate-600">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-5 text-sm font-semibold">
          <Link href={`/work/${project.slug}`} className="text-brand hover:underline">
            Read case study &rarr;
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
