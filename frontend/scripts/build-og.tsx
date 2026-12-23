// Renders public/opengraph-image.png — the social preview card — from SITE copy,
// the brand tokens and the shared logo, so it can no longer drift from the site
// the way the hand-exported Figma PNG it replaces did. Wired into prebuild and
// the flake's image buildPhase; public/ is git-ignored, so the output is not
// committed.
//
// Satori (bundled in next/og) is not a browser: only flexbox lays out, every box
// with more than one child needs an explicit `display: flex`, and it cannot read
// variable fonts — hence the static instances in scripts/og-fonts/. They are cut
// from the same faces the site loads (application/styles/fonts, see its README).
// SourceSerif4-Regular is the default instance of SourceSerif4-Variable.woff2:
// the same outlines, with the variation tables dropped.
//
// The card's copy is English, so the fonts need no wider coverage than that.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ImageResponse } from "next/og.js";

import { SITE } from "../shared/config/site";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const font = (file: string) =>
  readFileSync(path.join(root, "scripts/og-fonts", file));

const MIST = SITE.theme.mist;
const HAIRLINE = "rgba(230,225,211,0.14)";

// The lockup ships black — the site paints it through a CSS mask; satori draws
// SVG as-is, so recolour it here.
const logo = readFileSync(
  path.join(root, "public/assets/logo.svg"),
  "utf8"
).replaceAll('"black"', `"${MIST}"`);

const card = (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      width: 1200,
      height: 630,
      padding: "72px 88px 48px",
      backgroundColor: SITE.theme.black,
      fontFamily: "Inter",
      color: MIST,
    }}
  >
    <div style={{ display: "flex", alignItems: "center" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- satori rasterises <img>, not next/image */}
      <img
        src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`}
        height={64}
        width={74}
        alt=""
      />
      <div style={{ marginLeft: 16, fontSize: 28, lineHeight: 1 }}>
        {SITE.name}
      </div>
    </div>

    <div style={{ display: "flex", flexGrow: 1 }} />

    <div
      style={{
        width: 860,
        fontFamily: "Source Serif 4",
        fontSize: 84,
        lineHeight: 1.04,
        letterSpacing: -1.3,
      }}
    >
      {SITE.tagline}
    </div>
    <div
      style={{
        marginTop: 32,
        width: 800,
        fontSize: 28,
        lineHeight: 1.45,
        color: "#b9c2d0",
      }}
    >
      {SITE.description}
    </div>
    <div
      style={{
        display: "flex",
        marginTop: 56,
        paddingTop: 28,
        borderTop: `1px solid ${HAIRLINE}`,
        fontSize: 20,
        color: "#8a96ac",
      }}
    >
      evinvest.ltd · Quy Nhon, Vietnam
    </div>
  </div>
);

const png = await new ImageResponse(card, {
  width: 1200,
  height: 630,
  fonts: [
    {
      name: "Inter",
      data: font("Inter-Regular.ttf"),
      weight: 400,
      style: "normal",
    },
    {
      name: "Source Serif 4",
      data: font("SourceSerif4-Regular.ttf"),
      weight: 400,
      style: "normal",
    },
  ],
}).arrayBuffer();

const out = path.join(root, "public/opengraph-image.png");
writeFileSync(out, Buffer.from(png));
console.log(`og: wrote ${out} (${png.byteLength} bytes)`);
