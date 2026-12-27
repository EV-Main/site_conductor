import { DEFAULT_LOCALE, isLocale } from "@evinvest/i18n";
import type { Locale } from "@evinvest/i18n";
import { metaCopy, type MetaNamespace } from "@/shared/seo/meta-copy";
import { isOgPage, ogImage } from "@/shared/seo/og-image";
import { pageMetadata } from "@/shared/seo/page-metadata";

// Every static page under app/[locale] wants the same five steps: resolve the
// route's locale, build a translator, and hand pageMetadata a title and
// description from `meta.<namespace>.*` plus a locale-free path. Only the
// namespace and the path differ, so they live here as arguments rather than as
// five copies that drift apart — which is the real risk, not the line count: a
// page whose title says one thing and whose canonical points somewhere else is
// invisible until a crawler tells you.
//
// Routes that need request data to build their metadata (the [slug] pages fetch
// a record and branch on 404) are deliberately NOT expressed here — they share
// the shape but not the logic, and folding them in would mean a helper with a
// switch in it.

/// The metadata itself, for pages that need to extend the result (e.g.
/// /publications spreads an RSS `alternates.types` onto it).
///
/// `locale` is passed through raw, exactly as pageMetadata expects: it does its
/// own fallback, and handing it the resolved value would be a second, silent
/// place for the fallback rule to live.
///
/// `contentLocales` narrows the alternates for a page whose BODY this repo does
/// not translate (the legal documents) — forwarded as-is to pageMetadata.
export function metadataFor(
  locale: string,
  ns: MetaNamespace,
  path: string,
  contentLocales?: readonly Locale[]
) {
  // Titles and descriptions are what a reader sees in the browser tab and in a
  // shared link — the one place the page's language shows before its body does.
  const resolved = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { title, description } = metaCopy(resolved, ns);
  // A page with no card of its own (the legal documents) shares the home one.
  const image = ogImage(isOgPage(ns) ? ns : "home", resolved);
  return pageMetadata({
    title,
    description,
    path,
    locale,
    contentLocales,
    image,
  });
}

/// Ready to re-export from a route: `export const generateMetadata =
/// localeMetadata("team", "/team")`.
///
/// A factory rather than a plain function so the route's `params` signature —
/// pure Next.js ceremony, identical on every page — stays here too instead of
/// being retyped five times.
export function localeMetadata(
  ns: MetaNamespace,
  path: string,
  contentLocales?: readonly Locale[]
) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }) {
    const { locale } = await params;
    return metadataFor(locale, ns, path, contentLocales);
  };
}

/// The English copy of a page, for its JSON-LD.
export const englishMeta = (ns: MetaNamespace) => metaCopy(DEFAULT_LOCALE, ns);
export type { MetaNamespace };
