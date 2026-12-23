import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";

import {
  formatPublicationDate,
  type Publication,
} from "@/entities/publication";
import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import { kindLabel, pdfHref } from "../model/presentation";
import { PdfLink } from "./pdf-link";

/**
 * The article's masthead: the way back, the kind, the dateline, and the byline
 * around the title. All of it is manifest copy, and all of it is translated —
 * which is exactly what the document below it is not.
 */
export function PublicationArticleHeader({
  publication,
  locale,
}: {
  publication: Publication;
  locale: Locale;
}) {
  const t = translate(locale);

  return (
    <header className="flex flex-col items-start gap-4 lg:gap-5">
      <Link
        href={localePath(locale, "/publications")}
        className={cn(
          "inline-flex min-h-11 items-center gap-2.5 type-nav text-ink-mid hover:text-ink active:text-ink-soft",
          FOCUS_RING
        )}
      >
        <span aria-hidden data-arrow="back">
          ←
        </span>
        {t("publications.allPublications", "All publications")}
      </Link>
      <p className="type-label text-ink-soft">
        {kindLabel(publication.kind, t)}
        {" · "}
        {/* <time> so the dateline is machine-readable on its own, not only
            inside the JSON-LD block. */}
        <time dateTime={publication.date}>
          {formatPublicationDate(publication.date, "long", locale)}
        </time>
      </p>
      <h1 className="title-rise w-full type-h1 break-words text-ink">{publication.title}</h1>
      <p className="type-lead text-ink-mid">{publication.dek}</p>
      <div className="flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-border pt-2">
        {publication.author && (
          <p className="type-caption text-ink-soft">
            {publication.author}
            {publication.role ? ` · ${publication.role}` : ""}
          </p>
        )}
        <PdfLink href={pdfHref(publication)}>
          {t("publications.downloadWhitepaper", "Download PDF")}
        </PdfLink>
      </div>
    </header>
  );
}
