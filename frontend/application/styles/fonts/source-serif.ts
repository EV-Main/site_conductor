import localFont from "next/font/local";
import "./source-serif-cyrillic.css";

// The display face of the coming-soon page and the redesigned site. A module of its own rather than a third
// export of ./index.ts: next/font preloads every face of the module a route
// imports, and index.ts is imported by the document every page renders.
//
// `variable` is the uikit's brand-scope hook, not a private name: `font-serif`
// is `@theme inline`, so its var() chain resolves on the element and the scope
// that sets `--brand-font-display` re-fonts its own subtree only.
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
  // `block`, not Playfair's `optional`: the headlines must be set in the
  // mockup's face. `optional` gives the font 100ms and then
  // keeps Georgia for the whole view, and a cold visit does not make 100ms.
  // `block` holds the text invisible until the preloaded 170 KB file arrives
  // (3s at most), so the headline paints once and never changes shape.
  display: "block",
  adjustFontFallback: false,
  fallback: ["SourceSerifCyrillic", "Georgia", "ui-serif", "serif"],
  variable: "--brand-font-display",
});
