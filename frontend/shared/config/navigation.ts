// The redesigned chrome's link lists. Hrefs are locale-free paths or absolute
// URLs: render them through `resolveNav`.

import { localePath, type Locale, type Translate } from "@evinvest/i18n";

import { CABINET_LOGIN_URL } from "./site";

export type NavEntry = {
  /** Absent while no page exists for it; the entry is then not rendered. */
  href?: string;
  label: (t: Translate) => string;
};
export type NavItem = { path: string; href: string; label: string };
export type NavColumn = {
  id: string;
  heading: (t: Translate) => string;
  links: NavEntry[];
};

const publications: NavEntry = {
  href: "/publications",
  label: t => t("nav.publications", "Publications"),
};
const team: NavEntry = {
  href: "/team",
  label: t => t("chrome.nav.team", "Team"),
};
const hiring: NavEntry = {
  href: "/hiring",
  label: t => t("chrome.nav.hiring", "Hiring"),
};
const contact: NavEntry = {
  href: "/contact",
  label: t => t("chrome.nav.contact", "Contact"),
};

const strategy: NavEntry = {
  href: "/publications/whitepaper",
  label: t => t("chrome.nav.strategy", "Strategy"),
};
const portfolio: NavEntry = {
  label: t => t("chrome.nav.portfolio", "Portfolio"),
};
export const INVESTOR_LOGIN: NavEntry = {
  href: CABINET_LOGIN_URL,
  label: t => t("chrome.nav.investorLogin", "Investor login"),
};
export const OPEN_ACCOUNT: NavEntry = {
  href: CABINET_LOGIN_URL,
  label: t => t("chrome.nav.openAccount", "Open an account"),
};

export const PRIMARY_NAV: NavEntry[] = [
  strategy,
  publications,
  team,
  hiring,
  contact,
];

export const LEGAL_NAV: NavEntry[] = [
  { href: "/terms", label: t => t("chrome.nav.terms", "Terms") },
  { href: "/privacy", label: t => t("chrome.nav.privacy", "Privacy") },
  { href: "/risk", label: t => t("chrome.nav.risk", "Risk disclosure") },
];

// A column with no rendered links is left out.
export const FOOTER_COLUMNS: NavColumn[] = [
  {
    id: "fund",
    heading: t => t("chrome.footer.fund", "Fund"),
    links: [
      strategy,
      portfolio,
      publications,
      {
        href: "/publications/whitepaper",
        label: t => t("chrome.nav.whitepaper", "Whitepaper"),
      },
    ],
  },
  {
    id: "company",
    heading: t => t("chrome.footer.company", "Company"),
    links: [team, hiring, contact],
  },
  {
    id: "investors",
    heading: t => t("chrome.footer.investors", "Investors"),
    links: [INVESTOR_LOGIN, OPEN_ACCOUNT],
  },
  {
    id: "legal",
    heading: t => t("chrome.footer.legal", "Legal"),
    links: LEGAL_NAV,
  },
];

export function resolveNav(
  entries: NavEntry[],
  locale: Locale,
  t: Translate
): NavItem[] {
  return entries.flatMap(({ href, label }) =>
    href
      ? [
          {
            path: href,
            href: href.startsWith("/") ? localePath(locale, href) : href,
            label: label(t),
          },
        ]
      : []
  );
}
