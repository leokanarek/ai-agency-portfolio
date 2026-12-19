import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";

const { seo, meta } = getDictionary("pl");

export const alt = seo.ogImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared OpenGraph image (Dark Neon Glass), statically generated at build time and inherited by every route. */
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
          padding: "72px 80px",
          background: "#050508",
          backgroundImage:
            "radial-gradient(70% 60% at 50% 110%, rgba(168,85,247,0.45), transparent 70%), radial-gradient(40% 40% at 90% 0%, rgba(192,38,211,0.25), transparent 70%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: "linear-gradient(135deg, #9333EA, #C026D3)",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            N
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{meta.siteName}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 9999,
              border: "1px solid rgba(168,85,247,0.6)",
              background: "#12121A",
              fontSize: 24,
              color: "#E9D5FF",
            }}
          >
            {seo.ogImage.eyebrow}
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 980 }}>
            {seo.ogImage.title}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "#A1A1AA" }}>{seo.ogImage.footer}</div>
      </div>
    ),
    size,
  );
}
