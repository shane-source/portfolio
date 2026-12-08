import Link from "next/link";
import Icon from "./Icon";

export default function ServiceCard({ icon, title, text, href }) {
  return (
    <article className="flex flex-col items-center border-slate-200 px-6 py-8 text-center lg:border-l">
      <Icon name={icon} className="h-9 w-9 text-ink" />
      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
      {href && (
        <Link href={href} className="mt-4 text-sm font-semibold text-brand hover:underline">
          Learn more<span className="sr-only"> about {title.toLowerCase()}</span>
        </Link>
      )}
    </article>
  );
}
