"use client";

import { useEffect, useMemo, useState } from "react";
import { localePath, type Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";
import { Container } from "@evinvest/uikit";

import type { Publication } from "@/entities/publication";
import {
  ResultCount,
  SearchField,
  ShortcutsDialog,
  usePublicationSearch,
} from "@/features/publication-search";
import { cn } from "@/shared/lib/utils";

import { href } from "../model/presentation";
import { FilterChips, type KindFilter } from "./filter-chips";
import {
  RESULTS_ID,
  countsByKind,
  getText,
  getTitle,
  rowId,
} from "./publication-index-shared";
import { PublicationResults, SELECTED } from "./publication-results";
import { WhitepaperBand } from "./whitepaper-band";

export function PublicationIndex({
  publications,
  locale,
}: {
  publications: Publication[];
  locale: Locale;
}) {
  const t = useT();
  const [kind, setKind] = useState<KindFilter>("all");

  const counts = useMemo(() => countsByKind(publications), [publications]);

  // The whitepaper has its own band under the list, so it goes last: the arrow
  // keys must walk the entries in the order the screen shows them.
  const items = useMemo(
    () =>
      kind === "all"
        ? [
            ...publications.filter(p => p.kind !== "whitepaper"),
            ...publications.filter(p => p.kind === "whitepaper"),
          ]
        : publications.filter(p => p.kind === kind),
    [kind, publications]
  );

  const {
    query,
    setQuery,
    results,
    selectedIndex,
    setSelectedIndex,
    helpOpen,
    setHelpOpen,
    inputRef,
  } = usePublicationSearch({
    items,
    getTitle,
    getText,
    getHref: publication => localePath(locale, href(publication)),
    basePath: localePath(locale, "/publications"),
  });

  const selected = selectedIndex === null ? undefined : results[selectedIndex];

  // Arrowing past the fold would otherwise move an off-screen highlight.
  useEffect(() => {
    if (!selected) return;
    document
      .getElementById(rowId(selected.slug))
      ?.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  }, [selected]);

  // The lead only earns its extra room in the resting state: once someone is
  // searching or filtering, every result deserves equal weight.
  const showLead = query === "" && kind === "all";
  const listed = showLead
    ? results.filter(p => p.kind !== "whitepaper")
    : results;
  const standing = showLead
    ? results.filter(p => p.kind === "whitepaper")
    : [];

  return (
    <div id={RESULTS_ID}>
        <div data-surface="paper" className="bg-background text-ink">
          <Container className="flex flex-col gap-5 pt-18 lg:pt-30">
            <FilterChips
              value={kind}
              onChange={next => {
                // The old index would point into a list that no longer exists.
                setSelectedIndex(null);
                setKind(next);
              }}
              counts={counts}
            />
            <div className="w-full max-w-160">
              <SearchField
                value={query}
                onChange={setQuery}
                inputRef={inputRef}
                controlsId={RESULTS_ID}
              />
            </div>
            {/* Stays mounted: the field is described by it, and a live region
                that appears with its text is not announced. */}
            <div className={query === "" ? "sr-only" : undefined}>
              <ResultCount shown={results.length} total={items.length} />
            </div>
          </Container>

          {/* The highlight drives Enter, so it has to be announced to anyone
              who cannot see it. */}
          <p aria-live="polite" className="sr-only">
            {selected
              ? t("publications.announce", "{title} — {position} of {total}", {
                  title: selected.title,
                  position: (selectedIndex ?? 0) + 1,
                  total: results.length,
                })
              : ""}
          </p>

          <PublicationResults
            results={listed}
            query={query}
            showLead={showLead}
            selectedIndex={selectedIndex}
            locale={locale}
          />

          <ShortcutsDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
        </div>

        {standing.map((publication, index) => (
          <WhitepaperBand
            key={publication.slug}
            publication={publication}
            locale={locale}
            id={rowId(publication.slug)}
            className={cn(selectedIndex === listed.length + index && SELECTED)}
          />
        ))}
    </div>
  );
}
