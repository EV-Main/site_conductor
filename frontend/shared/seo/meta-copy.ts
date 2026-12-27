import type { Locale, Translate } from "@evinvest/i18n";
import { translate } from "@/shared/config/i18n";

/// Title and description for every static page under app/[locale], in one
/// place: the head, the JSON-LD graph and the OG cards all read them here. Both
/// halves are stated per namespace, so a page cannot be given a title with no
/// description, the shape a hand-written `meta.${ns}.title` lookup could not
/// enforce.
const META = (t: Translate) => ({
  home: {
    // The slogan of the hero, from its own three keys, so the two cannot drift.
    title: [
      t("home.hero.headline.strong", "Expected"),
      t("home.hero.headline.rest", "value,"),
      t("home.hero.headline.second", "on the ground."),
    ].join(" "),
    description: t(
      "meta.home.description",
      "Expected Value Investment is a Quy Nhon–based fund for Vietnam’s coastal real estate."
    ),
  },
  team: {
    title: t("meta.team.title", "Team"),
    description: t(
      "meta.team.description",
      "Investment, risk and technology specialists building institutional access to Vietnam’s coastal real estate — from an office in Quy Nhon."
    ),
  },
  hiring: {
    title: t("meta.hiring.title", "Hiring"),
    description: t(
      "meta.hiring.description",
      "We hire senior people across investment, development and client advisory — in Quy Nhon and Ho Chi Minh City."
    ),
  },
  contact: {
    title: t("meta.contact.title", "Contact"),
    description: t(
      "meta.contact.description",
      "Contact Expected Value Investment by form or email. Offices in Quy Nhon and Ho Chi Minh City."
    ),
  },
  publications: {
    title: t("meta.publications.title", "Publications"),
    description: t(
      "meta.publications.description",
      "Research, field notes and the whitepaper on Vietnam’s coastal real estate, from Expected Value Investment."
    ),
  },
  whitepaper: {
    title: t("meta.whitepaper.title", "Whitepaper"),
    description: t(
      "meta.whitepaper.description",
      "The Expected Value Investment whitepaper: the standing thesis on coastal real estate in Quy Nhon, Vietnam."
    ),
  },
  terms: {
    title: t("meta.terms.title", "Terms of Service"),
    description: t(
      "meta.terms.description",
      "The terms on which Expected Value Investment provides its website and investor cabinet."
    ),
  },
  privacy: {
    title: t("meta.privacy.title", "Privacy Policy"),
    description: t(
      "meta.privacy.description",
      "What personal data Expected Value Investment collects, why, who processes it, and your rights over it."
    ),
  },
  risk: {
    title: t("meta.risk.title", "Risk Disclosure"),
    description: t(
      "meta.risk.description",
      "The risks of investing through Expected Value Investment — read before subscribing."
    ),
  },
});

export type MetaNamespace = keyof ReturnType<typeof META>;

export const metaCopy = (locale: Locale, ns: MetaNamespace) =>
  META(translate(locale))[ns];
