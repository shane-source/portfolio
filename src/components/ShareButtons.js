/** Share links for WhatsApp, LinkedIn, X and Facebook. No scripts or trackers from those sites. */
export default function ShareButtons({ url, text }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "X", href: `https://x.com/intent/post?text=${t}&url=${u}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold">Share this project</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold hover:border-fg"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
