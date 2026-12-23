import Icon from "../Icon";
import { site } from "@/data/site";

/** LinkedIn and GitHub as proper buttons with their logos. They open in a new tab. */
export default function SocialLinks({ className = "" }) {
  const links = [
    { href: site.linkedin, label: "LinkedIn", icon: "linkedin", colour: "#0A66C2" },
    { href: site.github, label: "GitHub", icon: "github", colour: "currentColor" },
  ];
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label} profile (opens in a new tab)`}
          className="inline-flex items-center gap-2.5 rounded-full border border-fg/30 px-5 py-3 text-sm font-bold transition hover:border-fg hover:bg-fg/5"
        >
          <span style={{ color: l.colour }}>
            <Icon name={l.icon} className="h-4 w-4" />
          </span>
          {l.label}
        </a>
      ))}
    </div>
  );
}
