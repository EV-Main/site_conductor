import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SectionTitle } from "@/shared/ui/section-title";
import { Reveal } from "@/shared/ui/motion";

import { WhyNow } from "./why-now";

export function Thesis({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section
      aria-labelledby="home-thesis"
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap) gap-y-7">
        <div className="col-span-full lg:col-span-6">
          <SectionTitle
            eyebrow={t("home.thesis.eyebrow", "Thesis")}
            id="home-thesis"
          >
            {t(
              "home.thesis.title",
              "Capital leaving China is landing on Vietnam’s coast."
            )}
          </SectionTitle>
        </div>
        <Reveal className="col-span-full flex flex-col gap-6 type-body text-ink-mid lg:col-span-5 lg:col-start-8 lg:pt-10">
          <p>
            {t(
              "home.thesis.body",
              "China+1 moves supply chains — and the people who run them — into Vietnam. The primary markets are priced and constrained; coastal secondary cities are absorbing the capital they can no longer place."
            )}
          </p>
          <p>
            {t(
              "home.thesis.district",
              "Quy Nhon is one of those cities, and it is where we live and underwrite. We buy land and operating estates in one district, and we rent them."
            )}
          </p>
          <WhyNow locale={locale} />
        </Reveal>
      </Container>
    </section>
  );
}
