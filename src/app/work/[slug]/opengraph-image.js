import { ImageResponse } from "next/og";
import { projects, site } from "@/data/site";

// A separate preview picture for each project, used when a case study link is shared.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project preview";

export default async function Image({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug) || projects[0];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#FFFFFF",
          background: `linear-gradient(135deg, ${p.theme.from}, ${p.theme.to})`,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: p.theme.accent }}>{p.industry}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{p.name}</div>
          <div style={{ marginTop: 24, fontSize: 32, maxWidth: 1000, opacity: 0.9 }}>{p.summary.slice(0, 120)}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28 }}>
          {`${site.name}, full-stack engineer in ${site.city}`}
        </div>
      </div>
    ),
    size
  );
}
