import { Alert, AlertDescription, AlertTitle, Container } from "@evinvest/uikit";
import { localePath, type Locale, type Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { PageHero } from "@/shared/ui/page-hero";

import type { LegalDocument } from "../model/document";

// One frame for every legal document: the page hero with the effective date,
// then numbered sections. Static and server-rendered — there is nothing to
// hydrate on a page of prose.
export function LegalPage({
  locale,
  document,
}: {
  locale: Locale;
  document: (t: Translate) => LegalDocument;
}) {
  const t = translate(locale);
  const { status, title, lede, sections } = document(t);
  return (
    <article>
      <PageHero title={title} intro={lede}>
        <p className="type-caption text-ink-soft">
          {t("legal.effectiveDate", "Effective date")}: 1 January 2027
        </p>
        {/* Non-final documents carry a visible, machine-greppable
            (status === "draft") banner so a reader never mistakes the
            placeholder text for binding terms; it drops out on its own once
            the model sets status: "final". */}
        {status === "draft" && (
          <Alert variant="info" className="max-w-180">
            <AlertTitle>
              {t("legal.draft.title", "Draft — pending legal review")}
            </AlertTitle>
            <AlertDescription>
              {t(
                "legal.draft.body",
                "This document is a working draft and is not yet legally binding. It will be replaced with counsel-reviewed text before it takes effect."
              )}
            </AlertDescription>
          </Alert>
        )}
        {/* The headings are catalogue strings; the binding text is English
            until counsel signs it off (see views/legal/model). Saying so on
            the localised page keeps a translated heading from implying a
            translated document — the same seam note the publications carry. */}
        {locale !== "en" && (
          <p role="note" className="max-w-180 type-caption text-ink-soft">
            {t(
              "legal.documentInEnglish",
              "The headings are translated; the binding text of this document is in English."
            )}
          </p>
        )}
      </PageHero>

      <Container className="pb-(--band-py)">
        <div className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap)">
          {/* A narrower column than the page: about 70 characters a line. */}
          <div className="col-span-full min-w-0 lg:col-span-7">
            {sections.map((section, index) => (
              <section
                key={section.title}
                className="border-t border-border pt-7 pb-10 lg:pt-10"
              >
                <h2 className="mb-4 type-h3 break-words text-ink">
                  <span className="mr-3 type-label tabular-nums text-ink-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <div className="space-y-4 type-body break-words text-ink-mid">
                  {section.paragraphs.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map(bullet => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <footer className="flex flex-col items-start gap-3 border-t border-border pt-7">
              <p className="type-body text-ink-soft">
                {t("legal.questions", "Questions about this document?")}
              </p>
              <ArrowLink
                href={localePath(locale, "/contact")}
                className="min-h-11"
              >
                {t("legal.contactUs", "Contact us")}
              </ArrowLink>
            </footer>
          </div>
        </div>
      </Container>
    </article>
  );
}
