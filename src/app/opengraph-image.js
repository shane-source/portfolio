import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// This creates the preview picture shown when your link is shared on WhatsApp, LinkedIn, X and Facebook.
export const alt = `${site.brand}, full-stack engineer in ${site.city}, ${site.country}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0F172A",
          color: "#FAFAF7",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#0E7C66", marginRight: 16 }} />
          {site.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            Websites and software that help your business grow.
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#94A3B8" }}>
            {`Full-stack engineer in ${site.city}, ${site.country}`}
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#6EE7B7" }}>Websites, web apps, mobile apps and backends</div>
      </div>
    ),
    size
  );
}
