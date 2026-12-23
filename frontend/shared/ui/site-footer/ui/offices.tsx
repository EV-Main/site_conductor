import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { officeLines, officeNames } from "@/shared/config/office-format";
import { OFFICES } from "@/shared/config/site";

export function FooterOffices({ locale }: { locale: Locale }) {
  const label = officeNames(translate(locale));
  const countries = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <ul className="flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:gap-x-18 lg:pt-10">
      {OFFICES.map(office => (
        <li key={office.id} className="flex flex-col gap-1.5 lg:basis-105">
          <span className="type-label text-ink-soft">
            {label[office.id] ?? office.name}
          </span>
          <address className="type-caption text-ink-mid not-italic">
            {officeLines(office, countries).join(", ")}
          </address>
        </li>
      ))}
    </ul>
  );
}
