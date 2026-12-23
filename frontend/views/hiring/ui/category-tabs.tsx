"use client";

import { useT } from "@evinvest/i18n/react";
import { vacancyCategories, type VacancyCategoryKey } from "@/entities/vacancy";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import { useScrollEdges } from "./use-scroll-edges";

export function CategoryTabs({
  value,
  onChange,
}: {
  value: VacancyCategoryKey;
  onChange: (next: VacancyCategoryKey) => void;
}) {
  const t = useT();
  const { ref, edges } = useScrollEdges<HTMLDivElement>();
  return (
    <div className="relative">
      {/* The rule sits under the scroller: a border on it would clip the
          active tab's underline. */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-border"
      />
      {/* On a phone the row runs to the edge of the screen. */}
      <div
        ref={ref}
        role="group"
        data-more-start={edges.start}
        data-more-end={edges.end}
        aria-label={t("hiring.board.filterAria", "Filter roles by team")}
        className="tab-scroller relative -mx-(--page-px) flex gap-x-5.5 overflow-x-auto px-(--page-px) lg:mx-0 lg:gap-x-10 lg:px-0"
      >
        {vacancyCategories(t).map(category => (
          <button
            key={category.key}
            type="button"
            aria-pressed={category.key === value}
            onClick={event => {
              onChange(category.key);
              // A tab cut by the edge comes into full view when it is picked.
              event.currentTarget.scrollIntoView({
                inline: "center",
                block: "nearest",
              });
            }}
            className={cn(
              "flex min-h-11 min-w-11 shrink-0 cursor-pointer items-stretch focus-visible:ring-inset",
              category.key === value
                ? "text-ink"
                : "text-ink-mid hover:text-ink active:text-ink-soft",
              FOCUS_RING
            )}
          >
            <span className="tab-line pt-3 pb-3.5 type-nav whitespace-nowrap">
              {category.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
