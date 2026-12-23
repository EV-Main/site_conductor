import Link from "next/link";

import type { Publication } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import { ResearchPreview } from "./research-preview";

export function ResearchRow({
  publication,
  date,
  meta,
  facts,
  href,
}: {
  publication: Publication;
  date: string;
  meta: string;
  facts: string;
  href: string;
}) {
  return (
    <div className="group relative hover:z-10 focus-within:z-10">
      <Link
        href={href}
        className={cn(
          "-mx-4 grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 border-t border-border px-4 py-5 hover:bg-ink/5 lg:grid-cols-[10rem_1fr_11.25rem_auto] lg:py-7",
          FOCUS_RING
        )}
      >
        <span className="type-caption text-ink-soft group-hover:text-ink">
          {date}
          <span className="lg:hidden"> · {meta}</span>
        </span>
        <span className="order-last col-span-2 type-h3 text-ink lg:order-none lg:col-span-1">
          {publication.title}
        </span>
        <span className="hidden type-label text-ink-soft lg:block">{meta}</span>
        <span
          aria-hidden
          className="type-lead text-ink-mid group-hover:text-ink"
        >
          →
        </span>
      </Link>
      <ResearchPreview publication={publication} facts={facts} />
    </div>
  );
}
