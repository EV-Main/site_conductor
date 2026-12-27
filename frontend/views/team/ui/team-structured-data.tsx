import type { Locale } from "@evinvest/i18n";

import { teamPersonNodes } from "@/entities/team";
import { metaCopy } from "@/shared/seo/meta-copy";
import { PageGraph } from "@/shared/seo/page-graph";
import { ORG_ID } from "@/shared/seo/json-ld";

const PATH = "/team";

// /team is the canonical page for the people entities the homepage also lists —
// same Person @ids (see entities/team/seo), so the two pages reinforce one set
// of entities instead of competing. AboutPage (not a bare WebPage) is what tells
// Google the page is *about* the organization rather than merely mentioning it.
export function TeamStructuredData({ locale }: { locale: Locale }) {
  const { title, description } = metaCopy(locale, "team");
  const people = teamPersonNodes(locale);
  const refs = people.map(person => ({ "@id": person["@id"] }));

  return (
    <PageGraph
      path={PATH}
      locale={locale}
      name={title}
      description={description}
      type="AboutPage"
      trail={[{ name: title, path: PATH }]}
      webPageExtras={{ about: { "@id": ORG_ID }, mainEntity: refs }}
      organizationExtras={{ employee: refs }}
      nodes={people}
    />
  );
}
