import { OFFICES } from "@/shared/config/site";
import { officeNode } from "@/shared/seo/office";
import { englishMeta } from "@/shared/seo/locale-metadata";
import { PageGraph } from "@/shared/seo/page-graph";
import { ORG_ID } from "@/shared/seo/json-ld";

const PATH = "/contact";
const { title: NAME, description: DESCRIPTION } = englishMeta("contact");

// ContactPage carrying both LocalBusiness offices (shared/seo/office). Phone numbers and geo
// coordinates flow in automatically once OFFICES carries them — until then
// ldCompact omits the fields instead of shipping blanks.
export function ContactStructuredData() {
  const offices = OFFICES.map(officeNode);

  return (
    <PageGraph
      path={PATH}
      name={NAME}
      description={DESCRIPTION}
      type="ContactPage"
      trail={[{ name: NAME, path: PATH }]}
      webPageExtras={{ about: { "@id": ORG_ID } }}
      organizationExtras={{
        subOrganization: offices.map(office => ({ "@id": office["@id"] })),
      }}
      nodes={offices}
    />
  );
}
