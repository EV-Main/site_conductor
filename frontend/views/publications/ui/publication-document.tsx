import type { Locale } from "@evinvest/i18n";

import {
  hasTranslatedDocument,
  type Publication,
} from "@/entities/publication";
import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { DocumentReader } from "@/shared/ui/document-reader";
import { FOCUS_RING } from "@/shared/ui/focus";

import { pdfHref } from "../model/presentation";

/** The compiled report under its translated masthead. */
export function PublicationDocument({
  publication,
  htmlSrc,
  locale,
}: {
  publication: Publication;
  htmlSrc: string;
  locale: Locale;
}) {
  const t = translate(locale);
  return (
    // The document can be in another language than the page around it.
    <div lang={hasTranslatedDocument(publication, locale) ? undefined : "en"}>
      <DocumentReader
        htmlSrc={htmlSrc}
        fallback={
          <p lang={locale} className="type-body text-ink-mid">
            {t(
              "publications.unavailable",
              "This publication isn’t available right now —"
            )}{" "}
            <a
              href={pdfHref(publication)}
              download
              className={cn("text-ink underline", FOCUS_RING)}
            >
              {t("publications.downloadPdf", "download the PDF")}
            </a>
            .
          </p>
        }
      />
    </div>
  );
}
