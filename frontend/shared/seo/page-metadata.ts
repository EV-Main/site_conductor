import type { Metadata } from "next";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALES,
  localePath,
  type Locale,
} from "@evinvest/i18n";
import { SITE } from "@/shared/config/site";
import {
  alternateLocales,
  canonicalLocale,
  hreflangAlternates,
} from "@/shared/seo/hreflang";
import { ogImage, type PageImage } from "@/shared/seo/og-image";

// Why every page must call this instead of setting `title` + `description`
// alone: Next.js does NOT merge `openGraph` field-by-field. A page that omits
// the key inherits the root block *whole* — so /team used to ship the
// homepage's og:title, og:description AND og:url, telling every social crawler
// that the team page is the homepage. Same rule for `twitter`. Declaring both
// blocks per page is the only fix, and doing it through one helper keeps them
// from drifting out of step with the title/description they mirror.
//
// The OG image defaults to the home card of the page's locale; a page with its
// own card or art passes `image`.

// og:locale takes language_TERRITORY, unlike hreflang's bare language code.
const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
  vi: "vi_VN",
  fr: "fr_FR",
  de: "de_DE",
};

/**
 * The `og:locale` / `og:locale:alternate` pair for a page.
 *
 * Exported because the homepage cannot go through {@link pageMetadata} — its
 * title is the root `title.default` ("Expected Value Investment: …"), not a page title the
 * template appends the brand to — but it still needs these two fields to differ
 * per locale. Without it every `/xx` homepage shipped `og:locale=en_US`, telling
 * every social crawler that the German homepage is English.
 *
 * `alternateLocale` mirrors hreflang off the same set, so it is absent whenever
 * the page has no genuine alternates.
 */
export function ogLocaleFields(resolved: Locale, versions: readonly Locale[]) {
  return {
    // og:locale wants the underscored territory form ("en_US", "de_DE"), not
    // the bare hreflang code. Only en has a territory we actually publish from,
    // so the rest map to the language with its conventional region.
    locale: OG_LOCALES[resolved],
    ...(versions.length > 1
      ? {
          alternateLocale: versions
            .filter(locale => locale !== resolved)
            .map(locale => OG_LOCALES[locale]),
        }
      : {}),
  };
}

export type PageMetadataInput = {
  /// Page title WITHOUT the site name — the root `title.template` appends it.
  title: string;
  description: string;
  /// Locale-FREE, root-relative, no trailing slash (e.g. "/publications/x").
  /// The locale prefix is applied for you — never pass "/ru/team".
  path: string;
  /// The rendering locale, straight from the route's `params`. Determines the
  /// canonical and og:url: `en` is unprefixed, every other locale is `/xx/…`.
  ///
  /// Omitting it (or passing an unrecognised string) falls back to the default
  /// locale, which is right for the routes that live outside app/[locale].
  locale?: string;
  /// Defaults to the home OG card. Pass a section card or a publication cover
  /// to give the page its own preview.
  image?: PageImage;
  /// Locales this page's CONTENT exists in — not which locales can render it.
  ///
  /// Defaults to all five, which is right for everything driven by the message
  /// catalogues. Pass the narrower set for content this repo does not translate:
  /// a publication whose Typst document is English-only passes
  /// `publication.locales`, and its /ru, /vi, /fr and /de URLs then canonicalise
  /// to the English one instead of claiming to be German and Russian versions of
  /// a document that exists once, in English.
  contentLocales?: readonly Locale[];
  /// "article" unlocks the published-time / author / section OG fields below.
  type?: "website" | "article";
  article?: {
    publishedTime?: string;
    authors?: string[];
    section?: string;
  };
};

export function pageMetadata({
  title,
  description,
  path,
  locale,
  contentLocales = LOCALES,
  image,
  type = "website",
  article,
}: PageMetadataInput): Metadata {
  // The template only applies to the document <title>; og:title is a plain
  // string, so mirror the resolved form by hand or social cards lose the brand.
  const resolvedTitle = `${title} | ${SITE.name}`;

  const resolved: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;

  // The locales that are a real, indexable version of THIS page: indexed at all,
  // and carrying this page's content. Usually all five.
  const versions = alternateLocales(contentLocales);
  const card = image ?? ogImage("home", resolved);

  // A page that canonicalises elsewhere emits no hreflang: annotations on it
  // are discarded, and a set naming a URL which then points away from itself is
  // the "no return tag" conflict that makes Google drop the whole cluster.
  const url = localePath(canonicalLocale(resolved, contentLocales), path);
  const languages = versions.includes(resolved)
    ? hreflangAlternates(path, contentLocales)
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      type,
      siteName: SITE.name,
      title: resolvedTitle,
      description,
      url,
      ...ogLocaleFields(resolved, versions),
      images: [
        // A publication cover carries no size: it is whatever the blog flake
        // produced, so a declared one would be a guess.
        card,
      ],
      ...(type === "article" && article
        ? {
            publishedTime: article.publishedTime,
            authors: article.authors,
            section: article.section,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [card.url],
      ...(SITE.twitterHandle
        ? { site: SITE.twitterHandle, creator: SITE.twitterHandle }
        : {}),
    },
  };
}
