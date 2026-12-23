"use client";

import type { PublicationKind } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";
import { useT } from "@evinvest/i18n/react";
import type { Translate } from "@evinvest/i18n";

export type KindFilter = PublicationKind | "all";

const tabs = (t: Translate): { value: KindFilter; label: string }[] => [
  { value: "all", label: t("publications.filter.all", "All") },
  { value: "research", label: t("publications.kind.research", "Research") },
  {
    value: "field-note",
    label: t("publications.kind.fieldNotes", "Field notes"),
  },
  {
    value: "whitepaper",
    label: t("publications.kind.whitepaper", "Whitepaper"),
  },
];

export function FilterChips({
  value,
  onChange,
  counts,
}: {
  value: KindFilter;
  onChange: (next: KindFilter) => void;
  counts: Record<KindFilter, number>;
}) {
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("publications.filter.aria", "Filter publications by kind")}
      className="flex flex-wrap gap-x-5.5 border-b border-border lg:gap-x-10"
    >
      {tabs(t).map(tab => {
        const on = tab.value === value;
        // A kind nobody has published yet is a dead control, not a filter.
        const empty = counts[tab.value] === 0;
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={on}
            aria-disabled={empty || undefined}
            onClick={() => {
              if (!empty) onChange(tab.value);
            }}
            className={cn(
              "-mb-px flex min-h-11 min-w-11 items-stretch",
              on
                ? "text-ink"
                : empty
                  ? "cursor-default text-ink-soft"
                  : "cursor-pointer text-ink-mid hover:text-ink active:text-ink-soft",
              FOCUS_RING
            )}
          >
            <span className="tab-line flex items-baseline gap-1.5 pt-3 pb-3.5">
              <span className="type-nav">{tab.label}</span>
              <span className="hidden type-label text-ink-soft lg:inline">
                {counts[tab.value]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
