import type { Locale } from "@evinvest/i18n";

import {
  formatPublicationDate,
  type Publication,
} from "@/entities/publication";
import { translate } from "@/shared/config/i18n";
import { PageHero } from "@/shared/ui/page-hero";

import { factsOf, pdfHref } from "../model/presentation";
import { PdfLink } from "./pdf-link";
import { PublicationDocument } from "./publication-document";

/** The standing document: a page masthead, then the paper itself. */
export function WhitepaperView({
  publication,
  locale,
}: {
  publication: Publication;
  locale: Locale;
}) {
  const t = translate(locale);
  const facts = factsOf(publication, locale, t);
  return (
    <>
      <PageHero
        title={t("whitepaper.title", "Expected Value Investment Whitepaper")}
        intro={publication.dek}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-border pt-4">
          <p className="type-caption text-ink-soft">
            <time dateTime={publication.date}>
              {formatPublicationDate(publication.date, "long", locale)}
            </time>
            {[facts.pages, facts.minutes]
              .filter(Boolean)
              .map(fact => ` · ${fact}`)}
          </p>
          <PdfLink href={pdfHref(publication)}>
            {t("publications.downloadWhitepaper", "Download PDF")}
          </PdfLink>
        </div>
      </PageHero>
      <PublicationDocument
        publication={publication}
        htmlSrc="/whitepaper.dark.html"
        locale={locale}
      />
    </>
  );
}
