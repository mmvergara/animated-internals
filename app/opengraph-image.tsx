import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { COURSES } from "@/lib/courses"
import { SITE } from "@/lib/site"

export const alt = `${SITE.name}: animated, step-by-step courses on how technology works inside`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const INK = "#1d1b18"
const PAPER = "#f6f3ec"
const GOLD = "#e8c25a"

export default async function Image() {
  const dir = join(process.cwd(), "assets/fonts")
  const [extraBold, semiBold] = await Promise.all([
    readFile(join(dir, "Inter-ExtraBold.ttf")),
    readFile(join(dir, "Inter-SemiBold.ttf")),
  ])
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: PAPER,
        color: INK,
        fontFamily: "Inter",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="64" height="64" viewBox="0 0 256 256">
          <rect x="24" y="24" width="208" height="208" rx="36" fill={INK} />
          <rect x="44" y="72" width="168" height="140" rx="16" fill={PAPER} />
          <polygon
            points="90,98 170,142 90,186"
            fill={GOLD}
            stroke={GOLD}
            strokeWidth="11.2"
            strokeLinejoin="round"
          />
          <circle cx="52" cy="48" r="9" fill={GOLD} />
          <circle cx="80" cy="48" r="9" fill={PAPER} />
        </svg>
        <span style={{ fontSize: 34, fontWeight: 800 }}>{SITE.name}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          <span>See how technology&nbsp;</span>
          <span>works&nbsp;</span>
          <span style={{ background: GOLD, padding: "0 12px" }}>inside</span>
        </div>
        <span
          style={{
            marginTop: 28,
            fontSize: 32,
            fontWeight: 600,
            color: "#6a655b",
          }}
        >
          {COURSES.map((c) => c.title).join(" · ")}
        </span>
      </div>
      <span style={{ fontSize: 24, fontWeight: 600, color: "#9a9488" }}>
        {new URL(SITE.url).host}
      </span>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Inter", data: extraBold, weight: 800 },
        { name: "Inter", data: semiBold, weight: 600 },
      ],
    }
  )
}
