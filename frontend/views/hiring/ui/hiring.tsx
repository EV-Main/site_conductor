import type { Locale } from "@evinvest/i18n";

import type { VacancySummary } from "@/entities/vacancy";
import { HiringApply } from "./apply";
import { HiringBoard } from "./board";
import { HiringHero } from "./hero";
import { HiringProcess } from "./process";
import { HiringWhy } from "./why";
import { HiringStructuredData } from "./hiring-structured-data";

/** The searchable job board. Vacancies are fetched server-side (the backend is
 *  the source of truth) and filtered client-side in {@link HiringBoard}. */
export function HiringView({
  locale,
  vacancies,
}: {
  locale: Locale;
  vacancies: VacancySummary[];
}) {
  return (
    <>
      <HiringStructuredData vacancies={vacancies} locale={locale} />
      <HiringHero locale={locale} />
      <HiringBoard vacancies={vacancies} />
      <HiringWhy locale={locale} />
      <HiringProcess locale={locale} />
      <HiringApply locale={locale} />
    </>
  );
}
