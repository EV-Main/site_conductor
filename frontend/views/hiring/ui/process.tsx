import { Container } from "@evinvest/uikit";
import type { Locale, Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SectionTitle } from "@/shared/ui/section-title";

const steps = (t: Translate) => [
  {
    title: t("hiring.process.intro.title", "Intro call"),
    body: t(
      "hiring.process.intro.body",
      "A 30-minute conversation about you and us — no scripts."
    ),
  },
  {
    title: t("hiring.process.deep.title", "Deep dive"),
    body: t(
      "hiring.process.deep.body",
      "A real problem from our pipeline — no whiteboard puzzles."
    ),
  },
  {
    title: t("hiring.process.meet.title", "Meet the team"),
    body: t(
      "hiring.process.meet.body",
      "Time with the people you'd work beside, in Quy Nhon or remote."
    ),
  },
  {
    title: t("hiring.process.offer.title", "Offer"),
    body: t(
      "hiring.process.offer.body",
      "Clear and senior — usually within two weeks."
    ),
  },
];

export function HiringProcess({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section
      aria-labelledby="hiring-process"
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionTitle
          eyebrow={t("hiring.process.eyebrow", "Process")}
          id="hiring-process"
        >
          {t("hiring.process.title", "A short, honest process.")}
        </SectionTitle>
        <ol className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap)">
          {steps(t).map(({ title, body }, index) => (
            <li
              key={title}
              className="col-span-full flex min-w-0 gap-4 border-t border-border py-4.5 lg:col-span-3 lg:flex-col lg:gap-3 lg:pt-7 lg:pb-0"
            >
              {/* The list already numbers the steps for a screen reader. */}
              <span
                aria-hidden
                className="w-14 shrink-0 type-figure text-ink-soft"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="type-h3 break-words text-ink">{title}</h3>
                <p className="type-body text-ink-mid">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
