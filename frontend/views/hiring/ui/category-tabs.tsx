"use client";

import { useT } from "@evinvest/i18n/react";
import { vacancyCategories, type VacancyCategoryKey } from "@/entities/vacancy";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

export function CategoryTabs({
  value,
  onChange,
}: {
  value: VacancyCategoryKey;
  onChange: (next: VacancyCategoryKey) => void;
}) {
  const t = useT();
  return (
    <div className="relative">
      {/* The rule sits under the scroller: a border on it would clip the
          active tab's underline. */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-border"
      />
      <div
        role="group"
        aria-label={t("hiring.board.filterAria", "Filter roles by team")}
        className="relative flex gap-x-4.5 overflow-x-auto lg:gap-x-10"
      >
        {vacancyCategories(t).map(category => (
          <button
            key={category.key}
            type="button"
            aria-pressed={category.key === value}
            onClick={() => onChange(category.key)}
            className={cn(
              "flex min-h-11 min-w-11 shrink-0 items-end border-b pt-3 pb-3 focus-visible:ring-inset lg:pb-4.5",
              category.key === value
                ? "border-primary-ink text-ink"
                : "border-transparent text-ink-mid hover:text-ink",
              FOCUS_RING
            )}
          >
            <span className="type-nav whitespace-nowrap">{category.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
