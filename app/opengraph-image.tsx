import { ImageResponse } from "next/og"

import { site } from "@/content/site"

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          backgroundColor: "#F7F9FB",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(13, 95, 232, 0.12), transparent 42%), radial-gradient(circle at 100% 100%, rgba(35, 140, 110, 0.12), transparent 40%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#0D5FE8",
              color: "#ffffff",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            EC
          </div>
          <p
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 600,
              color: "#0F172A",
            }}
          >
            {site.shortName}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <p
            style={{
              margin: 0,
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#0F172A",
              maxWidth: "920px",
            }}
          >
            {site.role}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: "30px",
              lineHeight: 1.45,
              color: "#475569",
              maxWidth: "920px",
            }}
          >
            {site.branding}
          </p>
        </div>
      </div>
    ),
    { ...size }
  )
}
