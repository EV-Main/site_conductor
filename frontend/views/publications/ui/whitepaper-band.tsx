"use client";

import { localePath, type Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";
import { Container } from "@evinvest/uikit";

import type { Publication } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";
import { ArrowLink } from "@/shared/ui/arrow-link";

import { factsOf, href, pdfHref } from "../model/presentation";
import { PdfLink } from "./pdf-link";

/** The standing document, set apart from the dated research above it. */
export function WhitepaperBand({
  publication,
  className,
  id,
  locale,
}: {
  publication: Publication;
  className?: string;
  id: string;
  locale: Locale;
}) {
  const t = useT();
  const facts = factsOf(publication, locale, t);

  return (
    <Container className="flex flex-col gap-4 py-(--band-py) lg:gap-5">
      <p className="type-label text-ink-soft">
        {t("publications.standingDocument", "Standing document")}
      </p>
      <article
        id={id}
        className={cn(
          "flex flex-col gap-5 border-y border-border py-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:py-10",
          className
        )}
      >
        <div className="flex max-w-190 min-w-0 flex-col gap-3 lg:gap-4">
          <p className="type-label text-ink-soft">
            {[
              facts.kind,
              facts.category,
              facts.date,
              facts.pages,
              facts.minutes,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h2 className="type-h2 break-words text-ink">{publication.title}</h2>
          <p className="type-body text-ink-mid">{publication.dek}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-1 lg:flex-row lg:items-center lg:gap-8">
          <ArrowLink href={localePath(locale, href(publication))}>
            {t("home.hero.whitepaper", "Read the whitepaper")}
          </ArrowLink>
          <PdfLink href={pdfHref(publication)}>
            {t("publications.downloadWhitepaper", "Download PDF")}
          </PdfLink>
        </div>
      </article>
    </Container>
  );
}
