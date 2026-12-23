"use client";

import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";
import { type VacancySummary, teamLabels } from "@/entities/vacancy";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

/** Shared with the column captions above the list, so they stay aligned. */
export const ROW_GRID = "lg:grid-cols-(--layout-cols) lg:gap-x-(--layout-gap)";

export function RoleRow({
  vacancy,
  locale,
}: {
  vacancy: VacancySummary;
  locale: Locale;
}) {
  const t = useT();
  return (
    <Link
      href={localePath(locale, `/hiring/${vacancy.slug}`)}
      className={cn(
        "group -mx-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 px-4 py-4.5 hover:bg-ink/5 active:bg-ink/10 lg:py-7",
        ROW_GRID,
        FOCUS_RING
      )}
    >
      <h3 className="min-w-0 type-h3 break-words text-ink lg:col-span-6">
        {vacancy.title}
      </h3>
      <p className="col-span-full row-start-2 type-caption text-ink-soft lg:col-span-5 lg:col-start-7 lg:row-start-1 lg:grid lg:grid-cols-5 lg:gap-x-(--layout-gap) lg:type-body lg:text-ink-mid">
        <span className="lg:col-span-3">
          {teamLabels(t)[vacancy.category] ?? vacancy.category_label}
        </span>
        <span className="lg:hidden"> · </span>
        <span className="lg:col-span-2">{vacancy.location}</span>
      </p>
      <span
        aria-hidden
        data-arrow
        className="col-start-2 row-start-1 type-lead text-ink-mid group-hover:text-ink lg:col-start-12 lg:justify-self-end"
      >
        →
      </span>
    </Link>
  );
}
