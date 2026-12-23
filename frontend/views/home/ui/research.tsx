import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { coverStill, publicationsByKind } from "@/entities/publication";
import { translate } from "@/shared/config/i18n";
import { formatCalendarDate } from "@/shared/lib/intl";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { SectionTitle } from "@/shared/ui/section-title";

import { ResearchList, type ResearchReport } from "./research-list";

export function Research({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const kind = t("home.research.kind", "Research");
  const reports = publicationsByKind("research", locale)
    .slice(0, 3)
    .map((report): ResearchReport => {
      const pages =
        report.pages && `${report.pages} ${t("home.research.pages", "pp")}`;
      const minutes =
        report.readingMinutes &&
        `${report.readingMinutes} ${t("home.research.minutes", "min read")}`;
      return {
        href: localePath(locale, `/publications/${report.slug}`),
        title: report.title,
        date: formatCalendarDate(report.date, locale, "month"),
        meta: [kind, pages].filter(Boolean).join(" · "),
        category: report.category ?? kind,
        facts: [pages, minutes].filter(Boolean).join(" · "),
        summary: report.dek,
        summaryId: `home-report-${report.slug}`,
        cover: coverStill(report)?.url,
      };
    });
  const all = (
    <ArrowLink href={localePath(locale, "/publications")}>
      {t("home.research.all", "All publications")}
    </ArrowLink>
  );
  return (
    <section
      aria-labelledby="home-research"
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container className="flex flex-col gap-7 lg:gap-12">
        <div className="flex items-end justify-between gap-6">
          <SectionTitle
            eyebrow={t("home.research.eyebrow", "Research")}
            id="home-research"
          >
            {t("home.research.title", "From the research desk.")}
          </SectionTitle>
          <div className="hidden shrink-0 lg:block">{all}</div>
        </div>
        <ResearchList
          reports={reports}
          readLabel={t("publications.cta.readReport", "Read the report")}
        />
        <div className="-mt-3 lg:hidden">{all}</div>
      </Container>
    </section>
  );
}
