import type { Translate } from "@evinvest/i18n";

import type { Office } from "./site";

/// Keyed by `OFFICES[].id`.
export const officeNames = (t: Translate): Record<string, string> => ({
  quynhon: t("team.offices.quynhon", "Quy Nhon Head Office"),
  hcmc: t("team.offices.hcmc", "Ho Chi Minh Representative"),
});

/**
 * The postal address as street, town and country lines. It is not translated,
 * except for the country name: a courier or a map has to resolve it.
 */
export function officeLines(
  office: Office,
  countries: Intl.DisplayNames
): string[] {
  // The region is dropped where the city already says it (Ho Chi Minh City).
  const town = office.addressLocality.includes(office.addressRegion)
    ? office.addressLocality
    : `${office.addressLocality}, ${office.addressRegion}`;
  return [
    office.streetAddress,
    office.postalCode ? `${town} ${office.postalCode}` : town,
    countries.of(office.addressCountry) ?? office.addressCountry,
  ];
}
