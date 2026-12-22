import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Imatge per compartir a xarxes (1200x630). Es genera en el build, amb els
// mateixos elements que la portada: escut, Syne i el vermell del club.
export const alt = "Club Futbol Juneda — Temporada 26/27";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [syne, crest] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/syne/files/syne-latin-800-normal.woff")),
    readFile(join(process.cwd(), "public/data/Logo_cutout.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          backgroundColor: "#0A0A0B",
          backgroundImage: "radial-gradient(circle at 22% 50%, rgba(225,6,0,0.28) 0%, rgba(10,10,11,0) 55%)",
          fontFamily: "Syne",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${crest}`} width={262} height={385} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 0.92, letterSpacing: -2, textTransform: "uppercase" }}>
            <span style={{ color: "#FFFFFF" }}>Club</span>
            <span style={{ color: "#FFFFFF" }}>Futbol</span>
            <span style={{ color: "#E10600" }}>Juneda</span>
          </div>
          <span style={{ marginTop: 32, fontSize: 26, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
            Segona Catalana · 26/27
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Syne", data: syne, style: "normal", weight: 800 }] },
  );
}
