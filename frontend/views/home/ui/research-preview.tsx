import Image from "next/image";

import { cn } from "@/shared/lib/utils";
import { ArrowLink } from "@/shared/ui/arrow-link";

import type { ResearchReport } from "./research-list";

/**
 * The report the list points at. Every report is laid out in the same grid
 * cell, so the panel is as tall as the longest one and a change is a cross-fade.
 *
 * Hidden from assistive technology and out of the tab order: the row is the
 * link, and it is described by this text.
 */
export function ResearchPreview({
  reports,
  active,
  readLabel,
}: {
  reports: ResearchReport[];
  active: number;
  readLabel: string;
}) {
  return (
    <div aria-hidden className="hidden bg-ink/5 p-8 desk:grid">
      {reports.map((report, i) => (
        <div
          key={report.href}
          className={cn(
            "flex flex-col gap-4 transition-[opacity,visibility] duration-240 [grid-area:1/1]",
            i === active ? "opacity-100" : "invisible opacity-0"
          )}
        >
          {report.cover && (
            <div className="relative aspect-video">
              {/* The row beside the panel names the report. */}
              <Image
                src={report.cover}
                alt=""
                fill
                sizes="(min-width: 80rem) 23rem, 18rem"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex justify-between gap-6 type-label text-ink-soft">
            <p>{report.category}</p>
            <p>{report.facts}</p>
          </div>
          <p id={report.summaryId} className="type-body text-ink-mid">
            {report.summary}
          </p>
          <ArrowLink href={report.href} tabIndex={-1} className="mt-auto">
            {readLabel}
          </ArrowLink>
        </div>
      ))}
    </div>
  );
}
