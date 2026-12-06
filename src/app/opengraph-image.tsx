import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Link-preview image shown on WhatsApp, Instagram DMs, iMessage, X, Facebook, etc. */
export const alt = "Foursquare Gospel Church Oniru: A Wellspring of Life. Sundays 10AM, Tuesdays 6PM";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const toDataUrl = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString("base64")}`;

export default async function Image() {
  const [anton, bgFile, logoFile] = await Promise.all([
    readFile(join(process.cwd(), "src", "assets", "Anton-Regular.ttf")),
    readFile(join(process.cwd(), "public", "images", "hero-worship.jpg")),
    readFile(join(process.cwd(), "public", "images", "logo-light.png")),
  ]);
  const bg = toDataUrl(bgFile, "image/jpeg");
  const logo = toDataUrl(logoFile, "image/png");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0b0b0c" }}>
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(11,11,12,0.95) 0%, rgba(11,11,12,0.75) 55%, rgba(11,11,12,0.25) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", width: "100%" }}>
          <img src={logo} alt="" width={342} height={100} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Anton", fontSize: 118, lineHeight: 0.95, color: "#f4efe6", textTransform: "uppercase", display: "flex", flexDirection: "column" }}>
              <span>A Wellspring</span>
              <span>of Life</span>
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 20, alignItems: "center", fontSize: 28, color: "#f4efe6" }}>
              <span style={{ background: "#e2a72e", color: "#0b0b0c", padding: "8px 18px", fontWeight: 700 }}>SUN 10AM</span>
              <span style={{ background: "#e2a72e", color: "#0b0b0c", padding: "8px 18px", fontWeight: 700 }}>TUE 6PM</span>
              <span style={{ opacity: 0.85 }}>Onsite &amp; Online · Oniru, Victoria Island, Lagos</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
