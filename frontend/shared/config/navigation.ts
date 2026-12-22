// The redesigned chrome's link lists. Paths are locale-free: run them through
// `localePath`.

import type { Translate } from "@evinvest/i18n";

export type NavEntry = { path: string; label: (t: Translate) => string };

const publications: NavEntry = {
  path: "/publications",
  label: t => t("nav.publications", "Publications"),
};
const team: NavEntry = {
  path: "/team",
  label: t => t("chrome.nav.team", "Team"),
};
const hiring: NavEntry = {
  path: "/hiring",
  label: t => t("chrome.nav.hiring", "Hiring"),
};
const contact: NavEntry = {
  path: "/contact",
  label: t => t("chrome.nav.contact", "Contact"),
};

export const PRIMARY_NAV: NavEntry[] = [publications, team, hiring, contact];

export const LEGAL_NAV: NavEntry[] = [
  { path: "/terms", label: t => t("chrome.nav.terms", "Terms") },
  { path: "/privacy", label: t => t("chrome.nav.privacy", "Privacy") },
  { path: "/risk", label: t => t("chrome.nav.risk", "Risk disclosure") },
];
