import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Share image for WhatsApp, Facebook, etc. Generated from site.config.ts.
export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { colors } = site;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.text} 100%)`,
          color: colors.primaryText,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: colors.accent }}>
          {site.locality}
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 20, lineHeight: 1.05 }}>{site.name}</div>
        <div style={{ fontSize: 38, marginTop: 24, opacity: 0.9 }}>{site.tagline}</div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 28 }}>
          <div style={{ background: colors.accent, color: colors.text, padding: "12px 28px", borderRadius: 999 }}>
            {`WhatsApp ${site.contact.phone}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
