"use client";

import { useState } from "react";
import Link from "next/link";

import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import { ResearchPreview } from "./research-preview";

export type ResearchReport = {
  href: string;
  title: string;
  date: string;
  /** Kind and pages, for the row where there is no panel. */
  meta: string;
  category: string;
  facts: string;
  summary: string;
  summaryId: string;
  /** The publication's own cover as a still, for the panel. */
  cover?: string;
};

/** The rows, and beside them the panel with the report last pointed at. */
export function ResearchList({
  reports,
  readLabel,
}: {
  reports: ResearchReport[];
  readLabel: string;
}) {
  // Kept when the pointer leaves the row: it may be on its way to the panel.
  const [active, setActive] = useState(0);
  return (
    <div className="desk:grid desk:grid-cols-[minmax(0,1fr)_22rem] desk:gap-x-14 xl:desk:grid-cols-[minmax(0,1fr)_27rem]">
      <ul className="flex flex-col border-b border-border">
        {reports.map((report, i) => (
          <li key={report.href} className="flex-1 border-t border-border">
            <Link
              href={report.href}
              aria-describedby={report.summaryId}
              data-active={i === active}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "group/row relative -mx-4 grid h-full grid-cols-[1fr_auto] content-center items-baseline gap-x-6 gap-y-2 px-4 py-5 hover:bg-ink/5 active:bg-ink/10 desk:grid-cols-[8.5rem_1fr_auto] desk:py-8",
                FOCUS_RING
              )}
            >
              {/* The active row's accent, drawn over the rule it hangs from. */}
              <span
                aria-hidden
                className="absolute inset-x-4 -top-px hidden h-px origin-left scale-x-0 bg-primary-ink transition-transform duration-280 ease-(--ev-ease-out) group-data-[active=true]/row:scale-x-100 motion-reduce:transition-none desk:block"
              />
              <span className="type-caption text-ink-soft">
                {report.date}
                <span className="desk:hidden"> · {report.meta}</span>
              </span>
              <span className="order-last col-span-2 type-h3 text-balance text-ink transition-colors group-data-[active=true]/row:text-ink desk:order-none desk:col-span-1 desk:text-ink-soft">
                {report.title}
              </span>
              <span
                aria-hidden
                data-arrow
                className="type-lead text-ink-mid group-hover/row:text-ink"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ResearchPreview
        reports={reports}
        active={active}
        readLabel={readLabel}
      />
    </div>
  );
}
