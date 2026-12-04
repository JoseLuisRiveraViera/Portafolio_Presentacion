import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview for LinkedIn, WhatsApp and other sites, built from the portfolio palette.
export const alt = "José Luis Rivera Viera — Portafolio de desarrollo de software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const garnet = "#800000";
const ink = "#242327";
const muted = "#66636b";
const paper = "#fafafa";
const line = "#dfdde1";

const eyebrow = "PORTAFOLIO · JLRV.DEV";
const role = "Desarrollo software, de la idea a la experiencia.";
const stack = ["Next.js", "React", "Node.js", "Flutter"];

/** Loads a Manrope subset as TTF; returns null (default font) if Google Fonts is unreachable. */
async function loadManrope(weight: number, text: string) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Manrope:wght@${weight}&text=${encodeURIComponent(text)}`).then((response) => response.text());
    const source = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!source) return null;
    const response = await fetch(source);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/imagenes/yo.jpg"));
  const glyphs = `José Luis Rivera Viera. ${eyebrow} ${role} ${stack.join(" ")}`;
  const [bold, medium] = await Promise.all([loadManrope(800, glyphs), loadManrope(500, glyphs)]);
  const fonts = [
    ...(bold ? [{ name: "Manrope", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(medium ? [{ name: "Manrope", data: medium, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: paper, fontFamily: fonts.length ? "Manrope" : undefined }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 10, background: garnet }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 720, paddingLeft: 84 }}>
          <div style={{ display: "flex", alignItems: "center", color: garnet, fontSize: 22, fontWeight: 800, letterSpacing: 3 }}>
            <div style={{ width: 44, height: 3, marginRight: 16, borderRadius: 2, background: garnet }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 30, color: ink, fontSize: 86, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1.02 }}>
            <div style={{ display: "flex" }}>José Luis</div>
            <div style={{ display: "flex" }}>
              Rivera Viera<span style={{ marginLeft: -5, color: garnet }}>.</span>
            </div>
          </div>
          <div style={{ display: "flex", width: 150, height: 4, marginTop: 18, borderRadius: 4, background: garnet, opacity: 0.85 }} />
          <div style={{ display: "flex", marginTop: 30, color: muted, fontSize: 30, fontWeight: 500, lineHeight: 1.35 }}>{role}</div>
          <div style={{ display: "flex", marginTop: 34 }}>
            {stack.map((item) => (
              <div key={item} style={{ display: "flex", marginRight: 10, padding: "8px 20px", border: `2px solid ${line}`, borderRadius: 999, background: "#ffffff", color: ink, fontSize: 22, fontWeight: 500 }}>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", top: 92, right: 112, display: "flex", width: 340, height: 410 }}>
          <div style={{ position: "absolute", top: 22, left: 22, width: 340, height: 410, border: `3px solid ${garnet}`, borderRadius: 30, opacity: 0.6 }} />
          {/* The photo keeps its proportions and is shifted up inside the frame, so the head has room above it. */}
          <div style={{ display: "flex", width: 340, height: 410, overflow: "hidden", borderRadius: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img elements. */}
            <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} alt="" width={340} height={604} style={{ marginTop: -39 }} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
