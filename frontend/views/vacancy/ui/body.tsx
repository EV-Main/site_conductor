import type { ReactNode } from "react";
import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";
import { type VacancyDetail, teamLabels } from "@/entities/vacancy";
import { translate } from "@/shared/config/i18n";
import { DashList } from "./dash-list";
import { Glance } from "./glance";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-7">
      <h2 className="type-h3 text-ink">{title}</h2>
      {children}
    </div>
  );
}

export function VacancyBody({
  vacancy,
  locale,
}: {
  vacancy: VacancyDetail;
  locale: Locale;
}) {
  const t = translate(locale);
  const lists = [
    {
      title: t("vacancy.block.responsibilities", "What you'll do"),
      items: vacancy.responsibilities,
    },
    {
      title: t("vacancy.block.requirements", "What we're looking for"),
      items: vacancy.requirements,
    },
    {
      title: t("vacancy.block.niceToHave", "Nice to have"),
      items: vacancy.nice_to_have,
    },
    { title: t("vacancy.block.offer", "What we offer"), items: vacancy.offer },
  ];
  return (
    <section
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container>
        <div className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap) gap-y-12">
          <div className="col-span-full flex min-w-0 flex-col gap-10 lg:col-span-7">
            <Block title={t("vacancy.block.about", "About the role")}>
              <p className="type-body text-ink-mid">{vacancy.about}</p>
            </Block>
            {lists.map(
              ({ title, items }) =>
                items.length > 0 && (
                  <Block key={title} title={title}>
                    <DashList items={items} />
                  </Block>
                )
            )}
          </div>
          <aside className="col-span-full min-w-0 lg:sticky lg:top-8 lg:col-span-4 lg:col-start-9 lg:h-fit">
            <Glance
              vacancy={vacancy}
              team={teamLabels(t)[vacancy.category] ?? vacancy.category_label}
              locale={locale}
            />
          </aside>
        </div>
      </Container>
    </section>
  );
}
