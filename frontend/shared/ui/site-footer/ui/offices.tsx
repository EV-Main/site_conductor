import type { Locale, Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { OFFICES, type Office } from "@/shared/config/site";

/// Keyed by `OFFICES[].id`.
const names = (t: Translate): Record<string, string> => ({
  quynhon: t("team.offices.quynhon", "Quy Nhon Head Office"),
  hcmc: t("team.offices.hcmc", "Ho Chi Minh Representative"),
});

// The region is dropped where the city already says it (Ho Chi Minh City).
const address = (office: Office, countries: Intl.DisplayNames) =>
  [
    office.streetAddress,
    office.addressLocality,
    office.addressLocality.includes(office.addressRegion)
      ? undefined
      : office.addressRegion,
  ]
    .filter(Boolean)
    .join(", ")
    .concat(office.postalCode ? ` ${office.postalCode}` : "")
    .concat(`, ${countries.of(office.addressCountry)}`);

export function FooterOffices({ locale }: { locale: Locale }) {
  const label = names(translate(locale));
  const countries = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <ul className="flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:gap-x-18 lg:pt-10">
      {OFFICES.map(office => (
        <li key={office.id} className="flex flex-col gap-1.5 lg:basis-105">
          <span className="type-label text-ink-soft">
            {label[office.id] ?? office.name}
          </span>
          <address className="type-caption text-ink-mid not-italic">
            {address(office, countries)}
          </address>
        </li>
      ))}
    </ul>
  );
}
