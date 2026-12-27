import type { Locale } from "@evinvest/i18n";

import { publicationsFor, type Publication } from "@/entities/publication";

import { Masthead } from "./masthead";
import { PublicationIndex } from "./publication-index";
import { PublicationsStructuredData } from "./publications-structured-data";

/// Full article bodies are the search corpus, and the search runs in the
/// browser — so the whole corpus crosses the wire. Capped per entry: a few
/// hundred words carry the terms anyone actually searches for, while an
/// uncapped catalogue of 60-page reports would be a multi-megabyte payload on a
/// marketing page. Raise this only with a measurement to justify it.
const SEARCH_TEXT_BUDGET = 4_000;

function forClient(publication: Publication): Publication {
  const text = publication.text;
  if (text === undefined || text.length <= SEARCH_TEXT_BUDGET) {
    return publication;
  }
  return { ...publication, text: text.slice(0, SEARCH_TEXT_BUDGET) };
}

export function PublicationsView({ locale }: { locale: Locale }) {
  const publications = publicationsFor(locale);
  const count = (kind: Publication["kind"]) =>
    publications.filter(p => p.kind === kind).length;

  return (
    <>
      <PublicationsStructuredData locale={locale} />
      <Masthead
        locale={locale}
        fieldNoteCount={count("field-note")}
        researchCount={count("research")}
        whitepaperCount={count("whitepaper")}
        updatedAt={publications[0]?.date}
      />
      <PublicationIndex
        publications={publications.map(forClient)}
        locale={locale}
      />
    </>
  );
}
