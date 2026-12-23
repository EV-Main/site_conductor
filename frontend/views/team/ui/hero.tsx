import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";

export function TeamHero({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section className="pt-12 pb-16 lg:py-30">
      <Container className="flex flex-col gap-5 lg:gap-8">
        <h1 className="type-display text-ink">{t("team.title", "Team")}</h1>
        <p className="max-w-180 type-lead text-ink-mid">
          {t(
            "team.intro",
            "Investment, risk and technology specialists building institutional access to Vietnam’s coastal real estate — from an office in Quy Nhon."
          )}
        </p>
      </Container>
    </section>
  );
}
