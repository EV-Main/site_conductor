import localFont from "next/font/local";

// Self-hosted via next/font (no render-blocking <link> to Google Fonts).
// Each exposes a CSS variable consumed by globals.css / the Tailwind theme.
// Inter is the single neutral workhorse: it backs both the sans body copy and
// the "mono-tech" labels (tracked-out, uppercase) — replacing the former
// Space Grotesk / Space Mono pairing with one quieter, institutional grotesque.
// Self-hosted from the variable font (not next/font/google) so the production
// image builds hermetically — no Google fetch in the nix sandbox.
//
// The files are subset .woff2, not the upstream .ttf: the raw variable TTFs are
// megabytes per face and next/font <link rel=preload>s every one of them. See ./README.md for the exact subset command.
export const fontInter = localFont({
  src: [
    {
      path: "./Inter-Variable.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "./Inter-Italic-Variable.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  // Body copy must always be readable and must end up in Inter, so `swap`:
  // the metric-matched Arial paints immediately and upgrades. Between two
  // neutral grotesques on identical metrics that upgrade is barely perceptible.
  display: "swap",
  adjustFontFallback: "Arial",
  variable: "--font-inter",
});
