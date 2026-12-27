import type { Locale } from "@evinvest/i18n";

import { teamPersonNodes } from "@/entities/team";
import { OFFICES } from "@/shared/config/site";
import { LOGO_ID, ORG_ID } from "@/shared/seo/json-ld";
import { metaCopy } from "@/shared/seo/meta-copy";
import { officeNode, postalAddressNode } from "@/shared/seo/office";
import { PageGraph } from "@/shared/seo/page-graph";

// The home page is where the organization is described in full: the same @id
// every other page refers to, here with its offices and people.
export function HomeStructuredData({ locale }: { locale: Locale }) {
  const { title, description } = metaCopy(locale, "home");
  const offices = OFFICES.map(officeNode);
  const people = teamPersonNodes(locale);
  const [headOffice] = OFFICES;

  return (
    <PageGraph
      path="/"
      locale={locale}
      name={title}
      description={description}
      trail={[]}
      webPageExtras={{ about: { "@id": ORG_ID } }}
      organizationExtras={{
        "@type": "FinancialService",
        description,
        image: { "@id": LOGO_ID },
        ...(headOffice ? { address: postalAddressNode(headOffice) } : {}),
        subOrganization: offices.map(office => ({ "@id": office["@id"] })),
        employee: people.map(person => ({ "@id": person["@id"] })),
      }}
      nodes={[...offices, ...people]}
    />
  );
}
