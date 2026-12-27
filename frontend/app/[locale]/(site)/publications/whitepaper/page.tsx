import { DEFAULT_LOCALE, isLocale } from "@evinvest/i18n";
import { translate } from "@/shared/config/i18n";
import { notFound } from "next/navigation";

import { findPublication } from "@/entities/publication";
import { WhitepaperView } from "@/views/publications";
import { metadataFor } from "@/shared/seo/locale-metadata";
import { PageGraph } from "@/shared/seo/page-graph";

// Not `localeMetadata` like the other static pages: this one overrides
// `robots`, so it needs the Metadata itself rather than the bare shape the
// factory returns.
//
// `noindex` agrees with the page's absence from the sitemap and from ROUTES (see
// shared/config/site.ts). `follow` stays true so that its outbound links still
// pass link equity.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const base = metadataFor(locale, "whitepaper", "/publications/whitepaper");
  return { ...base, robots: { index: false, follow: true } };
}

// Filed under /publications with the research it underpins, but it is not a
// blog-flake article: it has its own flake and lands at public/whitepaper.*, so
// it keeps a static route of its own rather than resolving through [slug].
//
// Dynamic like the other articles: the document is read off disk per request, so
// the file the flake copied last is served. It also keeps the router from
// prefetching a document of several hundred kilobytes from every link to it.
export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = translate(resolved);
  const publication = findPublication("whitepaper", resolved);
  if (!publication) notFound();
  return (
    <>
      <PageGraph
        path="/publications/whitepaper"
        locale={resolved}
        name={t("whitepaper.name", "Whitepaper")}
        description={t(
          "meta.whitepaper.description",
          "The Expected Value Investment whitepaper: the standing thesis on coastal real estate in Quy Nhon, Vietnam."
        )}
        trail={[
          {
            name: t("nav.publications", "Publications"),
            path: "/publications",
          },
          {
            name: t("whitepaper.name", "Whitepaper"),
            path: "/publications/whitepaper",
          },
        ]}
      />
      <WhitepaperView publication={publication} locale={resolved} />
    </>
  );
}
