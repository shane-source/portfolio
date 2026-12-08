import Image from "next/image";

/** Shows the project's real cover image if it has one, otherwise a coloured mockup drawn with CSS. */
export default function ProjectMockup({ project, large = false }) {
  if (project.cover) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-slate-200 shadow-lg ${large ? "mx-auto max-w-3xl" : ""}`}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={1600}
          height={1000}
          sizes={large ? "(min-width: 768px) 768px, 100vw" : "(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="h-auto w-full"
        />
      </div>
    );
  }
  const { from, to, accent } = project.theme;
  return (
    <div
      role="img"
      aria-label={`Illustrated mockup of the ${project.name} website concept`}
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg ${
        large ? "mx-auto max-w-3xl" : ""
      }`}
    >
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 h-3 flex-1 rounded bg-slate-200" />
      </div>
      <div
        className={`relative p-5 ${large ? "sm:p-10" : ""}`}
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
          {project.industry}
        </p>
        <p className={`mt-2 font-serif font-semibold text-white ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}>
          {project.name}
        </p>
        <div className="mt-4 h-2 w-2/3 rounded bg-white/40" />
        <div className="mt-2 h-2 w-1/2 rounded bg-white/30" />
        <div className="mt-5 inline-block rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: accent, color: from }}>
          Get in touch
        </div>
        <div className={`mt-6 grid grid-cols-3 gap-2 ${large ? "sm:gap-4" : ""}`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className={`rounded-lg bg-white/20 ${large ? "h-24" : "h-12"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
