import Link from "next/link";
import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";
import { type VacancyDetail, teamLabels } from "@/entities/vacancy";
import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";
import { OutlineButtonLink } from "@/shared/ui/outline-button-link";
import { ShareButton } from "./share-button";
import { UntranslatedNotice } from "./untranslated-notice";

export function VacancyHero({
  vacancy,
  locale,
}: {
  vacancy: VacancyDetail;
  locale: Locale;
}) {
  const t = translate(locale);
  const team = teamLabels(t)[vacancy.category] ?? vacancy.category_label;
  const facts = [
    { label: t("vacancy.pill.location", "Location"), value: vacancy.location },
    { label: t("vacancy.pill.type", "Type"), value: vacancy.employment_type },
    { label: t("vacancy.pill.team", "Team"), value: team },
    {
      label: t("vacancy.pill.compensation", "Compensation"),
      value: vacancy.compensation,
    },
  ];
  return (
    <section className="pt-8 pb-16 lg:pt-12 lg:pb-30">
      <Container className="flex flex-col items-start gap-5 lg:gap-8">
        <Link
          href={localePath(locale, "/hiring")}
          className={cn(
            "inline-flex min-h-11 items-center gap-2.5 text-ink-mid hover:text-ink active:text-ink-soft",
            FOCUS_RING
          )}
        >
          <span aria-hidden data-arrow="back">
            ←
          </span>
          <span className="type-nav">
            {t("vacancy.back", "All open roles")}
          </span>
        </Link>
        {!vacancy.translated && <UntranslatedNotice locale={locale} />}
        <p className="type-label text-ink-soft">
          {team} · {vacancy.employment_type}
        </p>
        <h1 className="title-rise max-w-240 type-h1 break-words text-ink">
          {vacancy.title}
        </h1>
        <p className="max-w-180 type-lead text-ink-mid">{vacancy.summary}</p>

        <dl className="grid w-full grid-cols-(--layout-cols) gap-x-(--layout-gap)">
          {facts.map(fact => (
            <div
              key={fact.label}
              className="col-span-2 min-w-0 border-t border-border pt-4 pb-2 lg:col-span-3"
            >
              <dt className="type-label text-ink-soft">{fact.label}</dt>
              <dd className="type-body break-words text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          <OutlineButtonLink href="#apply">
            {t("vacancy.applyCta", "Apply for this role")}
          </OutlineButtonLink>
          <ShareButton />
        </div>
      </Container>
    </section>
  );
}
