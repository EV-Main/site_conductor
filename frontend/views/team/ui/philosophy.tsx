import { Container } from "@evinvest/uikit";
import type { Locale, Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SectionTitle } from "@/shared/ui/section-title";

const principles = (t: Translate) => [
  {
    title: t("team.philosophy.macro.title", "Macro-first research"),
    body: t(
      "team.philosophy.macro.body",
      "Every position starts from a top-down read of Vietnam's growth, urbanisation and coastal-tourism cycles — not from a single deal."
    ),
  },
  {
    title: t("team.philosophy.risk.title", "Technology-driven risk"),
    body: t(
      "team.philosophy.risk.body",
      "We build our own risk and research stack. Modelling and conservative leverage are set before capital is committed, so downside is sized before upside is sold."
    ),
  },
  {
    title: t(
      "team.philosophy.roots.title",
      "Local roots, institutional standards"
    ),
    body: t(
      "team.philosophy.roots.body",
      "A standing presence in Quy Nhon, paired with the reporting, governance and transparency international partners expect."
    ),
  },
];

export function TeamPhilosophy({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section
      aria-labelledby="team-philosophy"
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionTitle
          eyebrow={t("team.philosophy.eyebrow", "How we operate")}
          id="team-philosophy"
        >
          {t("team.philosophy.title", "A discipline, not a pitch.")}
        </SectionTitle>
        <ol className="border-b border-border">
          {principles(t).map(({ title, body }, i) => (
            <li
              key={title}
              className="grid grid-cols-(--layout-cols) items-baseline gap-x-(--layout-gap) gap-y-2 border-t border-border py-5 lg:py-9"
            >
              <span
                aria-hidden
                className="col-span-full type-caption text-ink-soft lg:col-span-1"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="col-span-full min-w-0 type-h3 text-ink lg:col-span-5">
                {title}
              </h3>
              <p className="col-span-full type-body text-ink-mid lg:col-span-6">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
