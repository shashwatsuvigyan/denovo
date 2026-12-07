import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const alt = `${business.name}, Gomti Nagar, Lucknow`;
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #faf8f5 0%, #f1e4e2 55%, #dce7df 100%)",
          color: "#183229",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: 2 }}>DeNovo · Dento &amp; Skin Care</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.02 }}>
          <span>Your smile. Your skin.</span>
          <span style={{ fontStyle: "italic", color: "#24483d" }}>Your confidence.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#5a615e", fontFamily: "sans-serif" }}>
          {business.doctor.name} · Gomti Nagar, Lucknow
        </div>
      </div>
    ),
    size
  );
}
