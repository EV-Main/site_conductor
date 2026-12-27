import { localePath, type Locale } from "@evinvest/i18n";

import type { VacancySummary } from "@/entities/vacancy";
import { metaCopy } from "@/shared/seo/meta-copy";
import { PageGraph } from "@/shared/seo/page-graph";
import { ldAbs, ORG_ID } from "@/shared/seo/json-ld";

const PATH = "/hiring";

// The board as a CollectionPage over an ItemList pointing at each role page.
// Deliberately NOT a list of JobPosting nodes: Google wants exactly one
// JobPosting per URL, on the role's own page (see vacancy-structured-data), and
// repeating them here would be a duplicate posting for every role.
export function HiringStructuredData({
  vacancies,
  locale,
}: {
  vacancies: VacancySummary[];
  locale: Locale;
}) {
  const { title, description } = metaCopy(locale, "hiring");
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
          numberOfItems: vacancies.length,
          itemListElement: vacancies.map((vacancy, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: ldAbs(localePath(locale, `/hiring/${vacancy.slug}`)),
            name: vacancy.title,
          })),
        },
      }}
    />
  );
}
