import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { publicationsByKind } from "@/entities/publication";
import { translate } from "@/shared/config/i18n";
import { formatCalendarDate } from "@/shared/lib/intl";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { Stagger, StaggerItem } from "@/shared/ui/motion";
import { SectionTitle } from "@/shared/ui/section-title";

import { ResearchRow } from "./research-row";

export function Research({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const reports = publicationsByKind("research", locale).slice(0, 3);
  const all = (
    <ArrowLink href={localePath(locale, "/publications")} className="min-h-11">
      {t("home.research.all", "All publications")}
    </ArrowLink>
  );
  return (
    <section aria-labelledby="home-research" className="py-(--band-py)">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <div className="flex items-end justify-between gap-6">
          <SectionTitle
            eyebrow={t("home.research.eyebrow", "Research")}
            id="home-research"
          >
            {t("home.research.title", "From the research desk.")}
          </SectionTitle>
          <div className="hidden lg:block">{all}</div>
        </div>
        <Stagger className="border-b border-border">
          {reports.map(report => {
            const date = formatCalendarDate(report.date, locale, "month");
            const pages =
              report.pages &&
              `${report.pages} ${t("home.research.pages", "pp")}`;
            const minutes =
              report.readingMinutes &&
              `${report.readingMinutes} ${t("home.research.minutes", "min read")}`;
            return (
              <StaggerItem key={report.slug}>
                <ResearchRow
                  publication={report}
                  date={date}
                  meta={[t("home.research.kind", "Research"), pages]
                    .filter(Boolean)
                    .join(" · ")}
                  facts={[pages, minutes, date].filter(Boolean).join(" · ")}
                  href={localePath(locale, `/publications/${report.slug}`)}
                />
              </StaggerItem>
            );
          })}
        </Stagger>
        <div className="lg:hidden">{all}</div>
      </Container>
    </section>
  );
}
