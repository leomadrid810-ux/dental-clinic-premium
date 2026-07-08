import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { siteConfig } from "@/content/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const RING_COLORS = ["#4A5940", "#C7A576", "#8C7A54", "#A8B99C"];

export default async function OgImage() {
  const rings = RING_COLORS.reduceRight<ReactNode>(
    (child, color, i) => (
      <div
        style={{
          display: "flex",
          width: 132 - i * 32,
          height: 132 - i * 32,
          borderRadius: 9999,
          border: `2px solid ${color}`,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {child}
      </div>
    ),
    <div style={{ display: "flex", width: 4, height: 4 }} />,
  );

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
          backgroundColor: "#F5F0E6",
        }}
      >
        <div style={{ display: "flex", marginBottom: 40 }}>{rings}</div>
        <div style={{ display: "flex", fontSize: 56, color: "#262420", fontWeight: 600 }}>
          {siteConfig.brandName}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#4A5940", marginTop: 16 }}>
          {`Odontología familiar en ${siteConfig.city} · desde ${siteConfig.foundingYear}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
