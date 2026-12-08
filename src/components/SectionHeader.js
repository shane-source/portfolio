export default function SectionHeader({ id, eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="h2">{title}</h2>
      {text && <p className={`lead ${center ? "mx-auto" : ""}`}>{text}</p>}
    </div>
  );
}
