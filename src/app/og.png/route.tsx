import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LINE_PATHS, LINE_VIEWBOX } from "@/components/logo-paths";

// Social image, written to out/og.png by the build. A route with its extension in the path (not the
// opengraph-image convention) so a plain file server sends it as image/png.
export const dynamic = "force-static";

export async function GET() {
  const font = await readFile(join(process.cwd(), "src/fonts/adventor-regular.otf"));
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LINE_VIEWBOX}" fill="#f4f4f4">${LINE_PATHS.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#255454", padding: "72px 80px", fontFamily: "Adventor", color: "#f4f4f4" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={300} height={201} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 900 }}>Cumbre internacional sobre la vida del suelo</div>
          <div style={{ fontSize: 30, opacity: 0.85 }}>Diciembre de 2027 · La Paz, México · 400 lugares</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 360 }}>
          <div style={{ flex: 3, background: "#6b7d63" }} />
          <div style={{ flex: 3, background: "#9b943c" }} />
          <div style={{ flex: 4, background: "#5585ab" }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Adventor", data: font, style: "normal", weight: 400 }] },
  );
}
