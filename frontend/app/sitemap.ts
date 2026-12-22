import type { MetadataRoute } from "next";
import { localePath } from "@evinvest/i18n";

import { ROUTES, SITE } from "@/shared/config/site";
import { alternateLocales, hreflangAlternates } from "@/shared/seo/hreflang";
import { isDraftLegalPath } from "@/views/legal";

export const dynamic = "force-static";

// Picked out of ROUTES by name: the rest of that list answers 404
// (next.config.ts `rewrites()`), and listing it would point crawlers at errors.
const SERVED = new Set(["/contact", "/terms", "/privacy", "/risk"]);

// Sitemap requires absolute URLs.
const abs = (path: string) => new URL(path, SITE.url).toString();

// Google wants one <url> per language version, each annotated with the whole
// set including itself. A route with one content locale gets no alternates.
// A draft legal page is noindex, so it is not listed either.
const listed = ROUTES.filter(
  route => SERVED.has(route.path) && !isDraftLegalPath(route.path)
);

const pages = listed.flatMap(route => {
  const languages = hreflangAlternates(route.path, route.contentLocales, abs);
  return alternateLocales(route.contentLocales).map(locale => ({
    url: abs(localePath(locale, route.path)),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(languages ? { alternates: { languages } } : {}),
  }));
});

export default function sitemap(): MetadataRoute.Sitemap {
  // `/` has no alternates: the coming-soon page's locale variants canonicalise
  // to it.
  return [{ url: SITE.url, changeFrequency: "monthly", priority: 1 }, ...pages];
}
