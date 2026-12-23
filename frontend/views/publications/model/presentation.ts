import type { Publication, PublicationKind } from "@/entities/publication";
import type { Locale, Translate } from "@evinvest/i18n";

import { formatCalendarDate } from "@/shared/lib/intl";

export function kindLabel(kind: PublicationKind, t: Translate): string {
  const label: Record<PublicationKind, string> = {
    "field-note": t("publications.kind.fieldNote", "Field note"),
    research: t("publications.kind.research", "Research"),
    whitepaper: t("publications.kind.whitepaper", "Whitepaper"),
  };
  return label[kind];
}

/// The verb states the format. A dispatch you watch and a report you read are
/// different things, and the label should not pretend otherwise.
export function ctaFor(publication: Publication, t: Translate): string {
  switch (publication.cover?.type) {
    case "video":
    case "youtube":
      return t("publications.cta.watchNote", "Watch the note");
    case "image":
      return t("publications.cta.readNote", "Read the note");
    case undefined:
      return publication.kind === "whitepaper"
        ? t("publications.cta.readWhitepaper", "Read the whitepaper")
        : t("publications.cta.readReport", "Read the report");
  }
}

/// The facts line of a publication, split so a phone can drop the longer half.
export function factsOf(
  publication: Publication,
  locale: Locale,
  t: Translate
) {
  const { pages, readingMinutes, category, kind } = publication;
  const label = kindLabel(kind, t);
  return {
    kind: label,
    category: category === label ? undefined : category,
    date: formatCalendarDate(publication.date, locale, "month"),
    pages: pages ? `${pages} ${t("home.research.pages", "pp")}` : undefined,
    minutes: readingMinutes
      ? `${readingMinutes} ${t("publications.minutes", "min")}`
      : undefined,
  };
}

export function href(publication: Publication): string {
  return `/publications/${publication.slug}`;
}

// The whitepaper has its own flake and lands at public/whitepaper.pdf, not
// alongside the blog-built documents — next.config's noindex rules encode the
// same split.
export function pdfHref(publication: Publication): string {
  return publication.kind === "whitepaper"
    ? "/whitepaper.pdf"
    : `/publications/${publication.slug}.pdf`;
}
