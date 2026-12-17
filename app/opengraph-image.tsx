import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = siteConfig.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#080d19",
          color: "#f4f7ff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, letterSpacing: 6, color: "#a1adc3" }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#a9c0ff" }} />
          {siteConfig.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.02, fontFamily: "sans-serif", fontWeight: 700 }}>
          <div>Before they scroll,</div>
          <div style={{ color: "#a9c0ff", fontStyle: "italic" }}>give them a reason to stay.</div>
        </div>
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#a1adc3" }}>{siteConfig.shortRole}</div>
      </div>
    ),
    size,
  );
}
