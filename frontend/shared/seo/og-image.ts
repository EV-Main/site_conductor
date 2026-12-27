import type { Locale } from "@evinvest/i18n";

import { config } from "@/config";
import { metaCopy, type MetaNamespace } from "@/shared/seo/meta-copy";

// The social cards scripts/build-og.tsx renders, one per page and locale. This
// is the only place their URL is made.

export const OG_PAGES = [
  "home",
  "team",
  "hiring",
  "publications",
  "whitepaper",
  "contact",
] as const satisfies readonly MetaNamespace[];

export type OgPage = (typeof OG_PAGES)[number];

export const isOgPage = (ns: MetaNamespace): ns is OgPage =>
  (OG_PAGES as readonly MetaNamespace[]).includes(ns);

export const OG_SIZE = { width: 1200, height: 630 };

export const ogCardPath = (page: OgPage, locale: Locale) =>
  `/og/${page}.${locale}.png`;

export type PageImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

export function ogImage(page: OgPage, locale: Locale): PageImage {
  const path = ogCardPath(page, locale);
  // Messengers cache a preview by URL, so a changed card needs a changed URL.
  const version = config.ogVersions[path];
  const { title, description } = metaCopy(locale, page);
  return {
    url: version ? `${path}?v=${version}` : path,
    alt: `${title.replace(/\.$/, "")}. ${description}`,
    ...OG_SIZE,
  };
}
