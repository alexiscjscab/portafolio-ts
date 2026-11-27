import { ImageResponse } from "next/og";

export const alt = "Alexis Beas — Desarrollador de Software";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 85% 15%, #25345c 0, #11131d 42%, #0b0c10 100%)",
          color: "#f6f7fb",
          display: "flex",
          height: "100%",
          justifyContent: "space-between",
          padding: "76px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#72e0df",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.18em",
              marginBottom: 28,
            }}
          >
            PORTFOLIO · CÓRDOBA, ARGENTINA
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              lineHeight: 1.05,
            }}
          >
            Alexis Beas
          </div>
          <div
            style={{
              color: "#b9c3d7",
              fontSize: 34,
              marginTop: 22,
            }}
          >
            Desarrollador de Software
          </div>
          <div
            style={{
              color: "#a7b0c4",
              fontSize: 22,
              marginTop: 48,
            }}
          >
            React · TypeScript · .NET · Node.js
          </div>
        </div>
        <div
          style={{
            alignItems: "center",
            border: "2px solid rgba(114, 224, 223, 0.45)",
            borderRadius: 28,
            color: "#72e0df",
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            height: 180,
            justifyContent: "center",
            width: 180,
          }}
        >
          AB
        </div>
      </div>
    ),
    size,
  );
}
