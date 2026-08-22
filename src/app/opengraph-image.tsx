import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0B0F1A",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(79,227,193,0.16), transparent 45%), radial-gradient(circle at 85% 15%, rgba(245,169,78,0.12), transparent 40%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#4FE3C1",
            }}
          />
          <div style={{ color: "#4FE3C1", fontSize: 22, letterSpacing: 2 }}>
            AVAILABLE FOR FREELANCE
          </div>
        </div>
        <div
          style={{
            color: "#EAEEF5",
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.1,
            display: "flex",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            color: "#F5A94E",
            fontSize: 34,
            marginTop: 20,
            display: "flex",
          }}
        >
          {siteConfig.title}
        </div>
        <div
          style={{
            color: "#8A96AC",
            fontSize: 26,
            marginTop: 24,
            display: "flex",
          }}
        >
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
