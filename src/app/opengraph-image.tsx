import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, infographiste et graphic designer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B0B0B", color: "#F5F5F0", padding: 64 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, color: "#8A8A85" }}>
          <span>CREATIVE PORTFOLIO</span>
          <span>{site.location.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 190, fontWeight: 700, lineHeight: 0.85, letterSpacing: -10 }}>
          <span>SAID</span>
          <span style={{ display: "flex" }}>
            IBIDARNE<span style={{ color: "#C8FF00" }}>.</span>
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#C8FF00", letterSpacing: 3 }}>INFOGRAPHISTE &amp; GRAPHIC DESIGNER</div>
      </div>
    ),
    size,
  );
}
