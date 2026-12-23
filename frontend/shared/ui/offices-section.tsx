import { Container } from "@evinvest/uikit";
import type { Locale, Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { officeLines, officeNames } from "@/shared/config/office-format";
import { OFFICES } from "@/shared/config/site";

/// Keyed by `OFFICES[].id`.
const officeRoles = (t: Translate): Record<string, string> => ({
  quynhon: t("team.offices.quynhon.role", "Coastal headquarters"),
  hcmc: t("team.offices.hcmc.role", "Investor relations"),
});

export function OfficesSection({
  locale,
  flushTop = false,
}: {
  locale: Locale;
  /** Under a band of the same colour, which already leaves the room above. */
  flushTop?: boolean;
}) {
  const t = translate(locale);
  const names = officeNames(t);
  const roles = officeRoles(t);
  const countries = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <section
      aria-labelledby="offices"
      className={flushTop ? "pb-(--band-py)" : "py-(--band-py)"}
    >
      <Container className="flex flex-col gap-4 lg:gap-5">
        <h2 id="offices" className="type-label text-ink-soft">
          {t("team.offices.eyebrow", "Offices")}
        </h2>
        <ul className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap)">
          {OFFICES.map(office => {
            // An office added with no name here would otherwise render an
            // empty heading, which reads as a styling bug rather than a gap.
            const name = names[office.id];
            if (!name) {
              throw new Error(`office "${office.id}" has no translated name`);
            }
            return (
              <li
                key={office.id}
                className="col-span-full flex min-w-0 flex-col gap-2.5 border-t border-border py-5 lg:col-span-6 lg:pt-8 lg:pb-0"
              >
                <h3 className="type-h3 text-ink">{name}</h3>
                <p className="type-label text-ink-soft">{roles[office.id]}</p>
                <address className="type-body text-ink-mid not-italic">
                  {officeLines(office, countries).map(line => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
