import { ImageResponse } from "next/og";

export const alt = "STENA25 — механизированная штукатурка в Находке";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "#0a0a0a",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 900, color: "#B6FF00" }}>
          STENA25
        </div>
        <div style={{ fontSize: 36, marginTop: 24, fontWeight: 700 }}>
          Механизированная штукатурка стен в Находке
        </div>
        <div style={{ fontSize: 24, marginTop: 16, color: "rgba(255,255,255,0.7)" }}>
          Ровные стены. Честные сроки. Приморский край.
        </div>
      </div>
    ),
    { ...size }
  );
}
