// Renders the social preview cards, one per page and locale, into public/og/
// from the copy of shared/seo/meta-copy.ts, the brand tokens and the shared
// logo. Wired into prebuild and the flake's image buildPhase, both before
// `next build`, which hashes the files into their URLs; public/ is git-ignored,
// so the output is not committed.
//
// Satori (bundled in next/og) is not a browser: only flexbox lays out, every box
// with more than one child needs an explicit `display: flex`, and it cannot read
// variable fonts or woff2 — hence the static instances in scripts/og-fonts/ (see
// application/styles/fonts/README.md).
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "@evinvest/i18n";
import { ImageResponse } from "next/og.js";

import { SITE } from "../shared/config/site";
import { metaCopy } from "../shared/seo/meta-copy";
import { OG_PAGES, OG_SIZE, ogCardPath } from "../shared/seo/og-image";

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

const fonts = [
  { name: "Inter", file: "Inter-Regular.ttf" },
  { name: "Source Serif 4", file: "SourceSerif4-Regular.ttf" },
  {
    name: "Source Serif 4 Cyrillic",
    file: "SourceSerif4-Regular-Cyrillic.ttf",
  },
].map(({ name, file }) => ({
  name,
  data: font(file),
  weight: 400 as const,
  style: "normal" as const,
}));

const card = (title: string, description: string) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      width: OG_SIZE.width,
      height: OG_SIZE.height,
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
        width: 900,
        fontFamily: "Source Serif 4, Source Serif 4 Cyrillic",
        fontSize: 80,
        lineHeight: 1.06,
        letterSpacing: -1.3,
        textWrap: "balance",
      }}
    >
      {title}
    </div>
    <div
      style={{
        marginTop: 28,
        width: 860,
        fontSize: 26,
        lineHeight: 1.45,
        color: "#b9c2d0",
      }}
    >
      {description}
    </div>
    <div
      style={{
        display: "flex",
        marginTop: 44,
        paddingTop: 28,
        borderTop: `1px solid ${HAIRLINE}`,
        fontSize: 20,
        color: "#8a96ac",
      }}
    >
      {new URL(SITE.url).host}
    </div>
  </div>
);

const publicDir = path.join(root, "public");
rmSync(path.join(publicDir, "og"), { recursive: true, force: true });
mkdirSync(path.join(publicDir, "og"), { recursive: true });

for (const locale of LOCALES) {
  for (const page of OG_PAGES) {
    const { title, description } = metaCopy(locale, page);
    const png = await new ImageResponse(card(title, description), {
      ...OG_SIZE,
      fonts,
    }).arrayBuffer();
    writeFileSync(
      path.join(publicDir, ogCardPath(page, locale)),
      Buffer.from(png)
    );
  }
}

// The unversioned address the site has always served, for links that hold it.
copyFileSync(
  path.join(publicDir, ogCardPath("home", "en")),
  path.join(publicDir, "opengraph-image.png")
);
console.log(`og: wrote ${LOCALES.length * OG_PAGES.length} cards to public/og`);
