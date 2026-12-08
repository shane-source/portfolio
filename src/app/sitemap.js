import { site, projects, landings } from "@/data/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...landings.map((l) => ({
      url: `${site.url}/services/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: p.concept ? 0.5 : 0.7,
    })),
  ];
}
