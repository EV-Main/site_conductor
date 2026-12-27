import type { Locale } from "@evinvest/i18n";

import { OFFICES } from "@/shared/config/site";
import { officeNode } from "@/shared/seo/office";
import { metaCopy } from "@/shared/seo/meta-copy";
import { PageGraph } from "@/shared/seo/page-graph";
import { ORG_ID } from "@/shared/seo/json-ld";

const PATH = "/contact";

// ContactPage carrying both LocalBusiness offices (shared/seo/office). Phone numbers and geo
// coordinates flow in automatically once OFFICES carries them — until then
// ldCompact omits the fields instead of shipping blanks.
export function ContactStructuredData({ locale }: { locale: Locale }) {
  const { title, description } = metaCopy(locale, "contact");
  const offices = OFFICES.map(officeNode);

  return (
    <PageGraph
      path={PATH}
      locale={locale}
      name={title}
      description={description}
      type="ContactPage"
      trail={[{ name: title, path: PATH }]}
      webPageExtras={{ about: { "@id": ORG_ID } }}
      organizationExtras={{
        subOrganization: offices.map(office => ({ "@id": office["@id"] })),
      }}
      nodes={offices}
    />
  );
}
