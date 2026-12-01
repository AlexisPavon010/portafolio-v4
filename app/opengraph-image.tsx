import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#07080b",
          color: "#f4f0e8",
          padding: "72px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#ffb199" }}>
          AUP // NEXO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: 6, color: "#c4bdb2" }}>
            ALEXIS UZIEL
          </div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 0.95, marginTop: 8 }}>
            Pavón
          </div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 18, color: "#c4bdb2" }}>
            Full Stack Developer · Argentina
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#3ee0ff" }}>
          React · Next.js · NestJS · PostgreSQL
        </div>
      </div>
    ),
    { ...size },
  );
}
