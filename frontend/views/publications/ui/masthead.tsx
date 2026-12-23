import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { formatPublicationDate } from "@/entities/publication";
import { translate } from "@/shared/config/i18n";

/// Counts come from the caller so this stays a dumb server component and the
/// view keeps a single read of the catalogue.
export function Masthead({
  fieldNoteCount,
  researchCount,
  whitepaperCount,
  updatedAt,
  locale,
}: {
  fieldNoteCount: number;
  researchCount: number;
  whitepaperCount: number;
  updatedAt?: string;
  locale: Locale;
}) {
  const t = translate(locale);
  // Real ICU plurals: Russian needs one/few/many/other for these counts, which
  // string concatenation cannot express.
  const counts = [
    t(
      "publications.stat.reports",
      "{count, plural, one {# report} other {# reports}}",
      { count: researchCount }
    ),
    t(
      "publications.stat.fieldNotes",
      "{count, plural, one {# field note} other {# field notes}}",
      { count: fieldNoteCount }
    ),
    t(
      "publications.stat.whitepapers",
      "{count, plural, one {# whitepaper} other {# whitepapers}}",
      { count: whitepaperCount }
    ),
  ];
  const updated =
    updatedAt &&
    t("publications.stat.updated", "Updated {date}", {
      date: formatPublicationDate(updatedAt, "long", locale),
    });

  return (
    <header>
      <Container className="flex flex-col gap-5 pt-12 pb-14 lg:gap-8 lg:pt-30 lg:pb-24">
        <h1 className="title-rise type-display break-words text-ink">
          {t("nav.publications", "Publications")}
        </h1>
        <p className="max-w-180 type-lead text-ink-mid">
          {t(
            "publications.intro",
            "Research is the desk work — macro models, land sweeps, yield decomposition. Field notes are the ground truth. The whitepaper is the standing document behind both."
          )}
        </p>
        <ul className="flex flex-wrap gap-y-1.5 border-t border-border pt-4 type-label text-ink-soft lg:gap-x-10 lg:pt-6">
          {counts.map(text => (
            // One line with separators on a phone, spread columns from lg.
            <li
              key={text}
              className="not-first:before:px-1 not-first:before:content-['·'] lg:not-first:before:content-none"
            >
              {text}
            </li>
          ))}
          {updated && <li className="w-full lg:w-auto">{updated}</li>}
        </ul>
      </Container>
    </header>
  );
}
