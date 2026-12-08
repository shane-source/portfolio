/** Small section title with a thin gold rule, used for the Services and Work sections. */
export default function CenteredTitle({ id, title, left = false }) {
  return (
    <div className={left ? "" : "text-center"}>
      <h2 id={id} className="text-sm font-bold uppercase tracking-[0.2em] text-ink">
        {title}
      </h2>
      <span aria-hidden="true" className={`mt-3 block h-px w-10 bg-gold ${left ? "" : "mx-auto"}`} />
    </div>
  );
}
