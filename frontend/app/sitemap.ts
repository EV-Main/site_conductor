import type { MetadataRoute } from "next";
import { localePath, type Locale } from "@evinvest/i18n";

import { allPublications, documentLocales } from "@/entities/publication";
import { listVacancies, vacancyCacheOptions } from "@/entities/vacancy";
import { type Route, ROUTES, SITE } from "@/shared/config/site";
import { alternateLocales, hreflangAlternates } from "@/shared/seo/hreflang";
import { isDraftLegalPath } from "@/views/legal";

// The build has no backend, so the roles arrive with a later revalidation.
export const revalidate = 3600;

// Sitemap requires absolute URLs.
const abs = (path: string) => new URL(path, SITE.url).toString();

type Entry = Omit<Route, "contentLocales"> & {
  contentLocales?: readonly Locale[] | undefined;
};

// Google wants one <url> per language version, each annotated with the whole
// set including itself. A route with one content locale gets no alternates.
const localised = (route: Entry) => {
  const languages = hreflangAlternates(route.path, route.contentLocales, abs);
  return alternateLocales(route.contentLocales).map(locale => ({
    url: abs(localePath(locale, route.path)),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(languages ? { alternates: { languages } } : {}),
  }));
};

// The whitepaper is noindex (its text is not in the SSR HTML).
const articles = (): Entry[] =>
  allPublications()
    .filter(publication => publication.kind !== "whitepaper")
    .map(publication => ({
      path: `/publications/${publication.slug}`,
      changeFrequency: "yearly",
      priority: 0.5,
      contentLocales: documentLocales(publication),
    }));

// A sitemap without the roles is better than none, so a failure only logs.
async function roles(): Promise<Entry[]> {
  try {
    const { data } = await listVacancies(vacancyCacheOptions);
    if (data) {
      return data.map(vacancy => ({
        path: `/hiring/${vacancy.slug}`,
        changeFrequency: "weekly",
        priority: 0.6,
      }));
    }
    console.warn("sitemap: the vacancy list is unavailable");
  } catch (error) {
    console.warn("sitemap: the vacancy list is unavailable", error);
  }
  return [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // A draft legal page is noindex, so it is not listed either.
  const pages = ROUTES.filter(route => !isDraftLegalPath(route.path));
  return [...pages, ...articles(), ...(await roles())].flatMap(localised);
}
