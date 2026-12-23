/** Uses the browser's built-in <details> element: accessible and needs no JavaScript. */
export default function FaqItem({ q, a }) {
  return (
    <details className="group border-b border-line py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
        {q}
        <span
          aria-hidden="true"
          className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-fg/10 text-xl text-fg transition group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="mt-3 max-w-3xl text-muted">{a}</p>
    </details>
  );
}
