import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { CountUp, Stagger, StaggerItem } from "@/shared/ui/motion";

export function Facts({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const facts = [
    {
      label: t("home.facts.irr.label", "Target IRR"),
      value: <CountUp value={16.4} decimals={1} suffix="% +" locale={locale} />,
      note: t("home.facts.irr.note", "Target, not a forecast [2]"),
    },
    {
      label: t("home.facts.strategy.label", "Strategy"),
      value: t("home.facts.strategy.value", "Rentals"),
      note: t("home.facts.strategy.note", "Coastal residential & hospitality"),
    },
    {
      label: t("home.facts.location.label", "Location"),
      value: t("home.facts.location.value", "Quy Nhon"),
      note: t("home.facts.location.note", "Gia Lai, Vietnam"),
    },
    {
      label: t("home.facts.closing.label", "Closing at"),
      value: <CountUp value={100} prefix="$" suffix="M" locale={locale} />,
      note: t("home.facts.closing.note", "Hard cap"),
    },
  ];
  // The figure size waits for 1440: below it a long value ("Vermietung") runs
  // into the next column.
  return (
    <Container className="pt-8 pb-10 lg:pt-10">
      <Stagger>
        <dl className="border-t border-border lg:grid lg:grid-cols-4 lg:border-b">
          {facts.map(fact => (
            <StaggerItem
              key={fact.label}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-3 border-b border-border py-3.5 lg:flex-col lg:flex-nowrap lg:justify-start lg:border-b-0 lg:border-l lg:py-7 lg:pr-6 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="type-label text-ink-soft">{fact.label}</dt>
              <dd className="type-h3 text-ink min-[90rem]:type-figure">{fact.value}</dd>
              <dd className="hidden type-caption text-ink-soft lg:block">
                {fact.note}
              </dd>
            </StaggerItem>
          ))}
        </dl>
      </Stagger>
      <div className="pt-3 type-caption text-ink-soft lg:pt-4">
        <p>
          {t(
            "home.facts.footnote.fund",
            "[1] Coastal rental real estate in Quy Nhon, Gia Lai, alongside a trading book. We follow the China+1 capital flow into Vietnam’s central coast and underwrite every asset on the ground."
          )}
        </p>
        <p>
          {t(
            "home.facts.footnote.irr",
            "[2] The target IRR is an objective, not a forecast or guarantee. Investing involves risk, including loss of capital."
          )}
        </p>
      </div>
    </Container>
  );
}
