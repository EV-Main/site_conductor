"use client";

import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";

import type { Publication } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";

import { factsOf, href } from "../model/presentation";

/**
 * One line of the index. The title is the link, stretched over the row, so the
 * accessible name stays the title alone.
 */
export function EntryRow({
  publication,
  heading: Heading,
  className,
  id,
  locale,
}: {
  publication: Publication;
  /** `h3` under the "More research" h2, `h2` when the list stands alone. */
  heading: "h2" | "h3";
  className?: string;
  id: string;
  locale: Locale;
}) {
  const t = useT();
  const facts = factsOf(publication, locale, t);
  const category = facts.category ?? facts.kind;

  return (
    <article
      id={id}
      className={cn(
        "group relative grid before:pointer-events-none before:absolute before:-inset-x-4 before:inset-y-0 before:transition-colors hover:before:bg-ink/5 has-[a:active]:before:bg-ink/10 grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2.5 border-t border-border py-5 has-focus-visible:before:ring-2 has-focus-visible:before:ring-ring lg:grid-cols-[10rem_1fr_8.75rem_7.5rem_auto] lg:py-8",
        className
      )}
    >
      <p className="type-label text-ink-soft">
        {facts.date}
        <span className="lg:hidden">
          {` · ${category}`}
          {facts.pages && ` · ${facts.pages}`}
        </span>
      </p>
      <div className="col-span-full row-start-2 flex min-w-0 flex-col gap-2.5 lg:col-span-1 lg:col-start-2 lg:row-start-1">
        <Heading className="type-h3 break-words text-ink">
          <Link
            href={localePath(locale, href(publication))}
            className="after:absolute after:inset-0 focus-visible:outline-hidden"
          >
            {publication.title}
          </Link>
        </Heading>
        <p className="max-w-160 type-caption text-ink-mid lg:type-body">
          {publication.dek}
        </p>
      </div>
      <p className="hidden type-label text-ink-soft lg:col-start-3 lg:row-start-1 lg:block">
        {category}
      </p>
      <p className="hidden type-caption text-ink-soft lg:col-start-4 lg:row-start-1 lg:block">
        {[facts.pages, facts.minutes].filter(Boolean).join(" · ")}
      </p>
      <span
        aria-hidden
        data-arrow
        className="col-start-2 row-start-1 type-lead text-ink-mid group-hover:text-ink lg:col-start-5"
      >
        →
      </span>
    </article>
  );
}
