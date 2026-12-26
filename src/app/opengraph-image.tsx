import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/data";

export const alt = "Laniyan Abdul-Qawi, developer advocate and software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(
    join(process.cwd(), "src/assets/hero-slides/hero-blockdag-mic.jpg"),
    "base64",
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a", color: "#f5f0eb" }}>
        <div
          style={{
            width: 700,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
          }}
        >
          <div style={{ display: "flex", fontSize: 28, color: "#ff5c28" }}>laniyanabdulqawi.com</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* One word per line, so the hyphenated surname never wraps mid-name. */}
            {PROFILE.name.split(" ").map((word) => (
              <div key={word} style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
                {word}
              </div>
            ))}
            <div style={{ display: "flex", marginTop: 24, fontSize: 28, color: "#b8b3ae" }}>
              Developer Advocate &amp; Software Engineer
            </div>
          </div>
        </div>
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={500}
          height={630}
          style={{ objectFit: "cover", objectPosition: "42% 20%" }}
        />
      </div>
    ),
    size,
  );
}
