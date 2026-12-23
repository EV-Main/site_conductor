import type { Locale } from "@evinvest/i18n";
import type { VacancyDetail } from "@/entities/vacancy";
import { translate } from "@/shared/config/i18n";
import { OutlineButtonLink } from "@/shared/ui/outline-button-link";

export function Glance({
  vacancy,
  team,
  locale,
}: {
  vacancy: VacancyDetail;
  team: string;
  locale: Locale;
}) {
  const t = translate(locale);
  const rows = [
    { label: t("vacancy.pill.team", "Team"), value: team },
    { label: t("vacancy.pill.location", "Location"), value: vacancy.location },
    { label: t("vacancy.pill.type", "Type"), value: vacancy.employment_type },
    {
      label: t("vacancy.pill.compensation", "Compensation"),
      value: vacancy.compensation,
    },
  ];
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-7">
      <h2 className="type-label text-ink-soft">
        {t("vacancy.glance", "At a glance")}
      </h2>
      <dl className="border-b border-border">
        {rows.map(row => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 border-t border-border py-3"
          >
            <dt className="type-label text-ink-soft">{row.label}</dt>
            <dd className="min-w-0 text-right type-body break-words text-ink">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <OutlineButtonLink href="#apply" className="w-full">
        {t("vacancy.applyCta", "Apply for this role")}
      </OutlineButtonLink>
    </div>
  );
}
