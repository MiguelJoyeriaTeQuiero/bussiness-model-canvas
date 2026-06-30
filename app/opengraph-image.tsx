import { ImageResponse } from "next/og";

export const alt = "Te Quiero · Modelo de Negocio 2025–2030";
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
          padding: "72px",
          background: "linear-gradient(135deg, #00557f 0%, #0099f2 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, opacity: 0.8 }}>
          TE QUIERO JEWELS · DESDE 1988
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            Reivindicando el valor
          </div>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>de&nbsp;</span>
            <span style={{ color: "#dcc08c" }}>lo accesible</span>
            <span>.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 30 }}>
          <span style={{ opacity: 0.85 }}>Business Model Canvas</span>
          <span style={{ fontWeight: 700, color: "#dcc08c" }}>2025 → 2030</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
