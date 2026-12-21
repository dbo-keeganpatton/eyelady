import { ImageResponse } from "next/og";

export const alt = "Eyelady Skateboards";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "radial-gradient(ellipse at 50% 0%, #10244d 0%, #050505 70%)",
          color: "#3B82F6",
          fontFamily: "monospace",
          border: "2px solid rgba(59,130,246,0.4)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, opacity: 0.6, letterSpacing: 6 }}>$ cat /etc/motd</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: 8, marginTop: 24 }}>
          EYELADY SKATEBOARDS
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#ededed", opacity: 0.7, marginTop: 24, letterSpacing: 4 }}>
          &gt; All others are dissolved_
        </div>
      </div>
    ),
    size,
  );
}
