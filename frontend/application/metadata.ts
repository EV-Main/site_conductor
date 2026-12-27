import type { Metadata, Viewport } from "next";
import { SITE } from "@/shared/config/site";
import { metaCopy } from "@/shared/seo/meta-copy";
import { ogImage } from "@/shared/seo/og-image";

// Must stay a STATIC export (no request data) so it streams despite the layout's
// `await cookies()` making routes dynamic — do NOT switch to generateMetadata.
// Icons are owned by the app/icon.* conventions. The OG image is declared here,
// not via the opengraph-image.* convention, because scripts/build-og.tsx renders
// one card per page and locale. X/Twitter falls back to og:image.
const home = metaCopy("en", "home");
const title = `${home.title} | ${SITE.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  // No `alternates` here: a root-level canonical cascades into every page that
  // doesn't define its own (noindexed /apps/*, the 404) and
  // stamps them canonical-to-homepage — a contradictory signal pair. Each
  // indexable page declares its own self-canonical (home's is in app/page.tsx).
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Lets Google show a large image/thumbnail and an untruncated snippet.
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title,
    description: SITE.description,
    url: "/",
    locale: "en_US",
    images: [ogImage("home", "en")],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
    ...(SITE.twitterHandle
      ? { site: SITE.twitterHandle, creator: SITE.twitterHandle }
      : {}),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // No `maximumScale: 1` — capping the scale blocks pinch-zoom, which is a
  // standing Lighthouse accessibility failure and a real barrier for low-vision
  // readers on a text-heavy research site. The reason it was there — iOS Safari
  // zooming the viewport when a focused control's text is under 16px — is now
  // fixed at the cause: every free-text input is `text-base` on phones (see
  // shared/ui/control.ts), so the zoom never fires and readers keep theirs.
  themeColor: SITE.theme.black,
};
