"use client";

import type { Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";
import { Container } from "@evinvest/uikit";

import type { Publication } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";

import { EntryRow } from "./entry-row";
import { LeadEntry } from "./lead-entry";
import { rowId } from "./publication-index-shared";

// Keyboard selection is a roving highlight, not a listbox: the rows stay
// ordinary links, so the highlight is styling plus a live region — no ARIA
// widget semantics we cannot honour.
export const SELECTED = "outline-2 outline-offset-2 outline-ring";

/**
 * What the index has to show for the current query: the empty note, or the
 * lead entry (in the resting state) above the list of the rest.
 */
export function PublicationResults({
  results,
  query,
  showLead,
  selectedIndex,
  locale,
}: {
  results: Publication[];
  query: string;
  showLead: boolean;
  selectedIndex: number | null;
  locale: Locale;
}) {
  const t = useT();
  const lead = showLead ? results[0] : undefined;
  const rows = lead ? results.slice(1) : results;
  const offset = lead ? 1 : 0;

  if (results.length === 0 && !showLead) {
    return (
      <Container className="py-14 lg:py-24">
        <p className="type-body text-ink-mid" role="status">
          {query === ""
            ? t(
                "publications.empty.filter",
                "Nothing published under this filter yet."
              )
            : t(
                "publications.empty.search",
                "Nothing matches “{query}”. Clear the search with Esc, or try a place name — most dispatches are titled after one.",
                { query }
              )}
        </p>
      </Container>
    );
  }

  return (
    <>
      {lead && (
        <LeadEntry
          publication={lead}
          locale={locale}
          id={rowId(lead.slug)}
          className={cn(selectedIndex === 0 && SELECTED)}
        />
      )}
      <Container className="flex flex-col gap-4 pt-14 pb-18 lg:gap-5 lg:pt-24 lg:pb-36">
        {lead && rows.length > 0 && (
          <h2 className="type-label text-ink-soft">
            {t("publications.moreResearch", "More research")}
          </h2>
        )}
        {rows.length > 0 && (
          <div className="border-b border-border">
            {rows.map((publication, index) => (
              <EntryRow
                key={publication.slug}
                publication={publication}
                heading={lead ? "h3" : "h2"}
                locale={locale}
                id={rowId(publication.slug)}
                className={cn(selectedIndex === index + offset && SELECTED)}
              />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
