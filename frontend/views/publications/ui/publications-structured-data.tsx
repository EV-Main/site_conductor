import { localePath, type Locale } from "@evinvest/i18n";

import { documentLocales, publicationsFor } from "@/entities/publication";
import { canonicalLocale } from "@/shared/seo/hreflang";
import { metaCopy } from "@/shared/seo/meta-copy";
import { PageGraph } from "@/shared/seo/page-graph";
import { ldAbs, ORG_ID } from "@/shared/seo/json-ld";

const PATH = "/publications";

// The hub as a CollectionPage over an ItemList of the articles, newest first
// (PUBLICATIONS is date-descending — see entities/publication/model/catalogue).
// The list carries only positions, URLs and titles: each article's own page
// holds the full Article node, and restating it here would duplicate it.
//
// The whitepaper is excluded to match the sitemap and ROUTES: its body mounts
// in a shadow root, so there is no indexable text behind that URL to list.
export function PublicationsStructuredData({ locale }: { locale: Locale }) {
  const { title, description } = metaCopy(locale, "publications");
  const entries = publicationsFor(locale).filter(
    publication => publication.kind !== "whitepaper"
  );

  return (
    <PageGraph
      path={PATH}
      locale={locale}
      name={title}
      description={description}
      type="CollectionPage"
      trail={[{ name: title, path: PATH }]}
      webPageExtras={{
        about: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListOrder: "https://schema.org/ItemListOrderDescending",
          numberOfItems: entries.length,
          itemListElement: entries.map((publication, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: ldAbs(
              localePath(
                canonicalLocale(locale, documentLocales(publication)),
                `/publications/${publication.slug}`
              )
            ),
            name: publication.title,
          })),
        },
      }}
    />
  );
}
