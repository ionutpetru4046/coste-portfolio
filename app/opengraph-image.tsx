import { ImageResponse } from "next/og";

export const alt = "Coste.Dev — Coste Ionut Petru, Full Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px",
        background: "#080a0f",
        color: "#f3f5f9",
        fontFamily: "Arial",
        border: "1px solid #252c3b",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
        <span style={{ fontWeight: 700 }}>Coste</span>
        <span style={{ color: "#5b8cff", fontWeight: 700 }}>.</span>
        <span style={{ fontWeight: 700 }}>Dev</span>
        <span
          style={{
            marginLeft: 24,
            color: "#9299a8",
            fontSize: 18,
            letterSpacing: 3,
          }}
        >
          PORTFOLIO
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#78a3ff",
            fontSize: 20,
            letterSpacing: 5,
            marginBottom: 22,
          }}
        >
          FULL STACK DEVELOPER · DUBLIN, IRELAND
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.15,
          }}
        >
          Coste Ionut Petru
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
            fontSize: 30,
            color: "#9299a8",
          }}
        >
          <span>Building modern web applications</span>
          <span>with React, Next.js, TypeScript & Node.js.</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #252c3b",
          paddingTop: 26,
          color: "#9299a8",
          fontSize: 20,
        }}
      >
        <span>React · Next.js · TypeScript · Node.js</span>
        <span style={{ color: "#78a3ff" }}>coste-dev-portfolio.vercel.app</span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
