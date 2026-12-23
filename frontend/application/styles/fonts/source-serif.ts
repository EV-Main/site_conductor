import localFont from "next/font/local";
import "./source-serif-cyrillic.css";

// The display face of the site.
//
// `variable` is the uikit's brand-scope hook, not a private name: `font-serif`
// and `font-display` read `--brand-font-display`, so the class on `<html>`
// sets them for every page, portals included.
//
// The two files here hold Latin and Vietnamese; Cyrillic is a separate pair
// that is not preloaded (./source-serif-cyrillic.css).
export const fontSourceSerif = localFont({
  src: [
    {
      path: "./SourceSerif4-Variable.woff2",
      style: "normal",
      weight: "300 500",
    },
    {
      path: "./SourceSerif4-Italic-Light.woff2",
      style: "italic",
      weight: "300",
    },
  ],
  // `block`, not `optional`: the headlines must be set in the
  // mockup's face. `optional` gives the font 100ms and then
  // keeps Georgia for the whole view, and a cold visit does not make 100ms.
  // `block` holds the text invisible until the preloaded 170 KB file arrives
  // (3s at most), so the headline paints once and never changes shape.
  display: "block",
  adjustFontFallback: false,
  fallback: ["SourceSerifCyrillic", "Georgia", "ui-serif", "serif"],
  variable: "--brand-font-display",
});
