import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base";

const variants = {
  primary: "bg-brand text-white shadow-sm hover:bg-brand-dark",
  dark: "bg-ink text-white hover:bg-slate-800",
  secondary: "border border-slate-300 bg-white text-ink hover:border-ink",
  light: "bg-white text-ink hover:bg-slate-100",
  gold: "bg-gold text-ink hover:bg-[#d8b283]",
  outlineLight: "border border-white/40 text-white hover:bg-white/10",
  whatsapp: "bg-[#25D366] text-ink hover:bg-[#1ebe5a]",
};

/** One button for the whole site. Pass `href` for a link, or use it as a normal button. */
export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (!href) {
    return (
      <button className={classes} {...props}>
        {children}
      </button>
    );
  }
  const isInternal = (href.startsWith("/") || href.startsWith("#")) && !href.endsWith(".pdf");
  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
