import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";

export function HiringHero({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section className="pt-12 pb-16 lg:py-30">
      <Container className="flex flex-col gap-5 lg:gap-8">
        <h1 className="type-display break-words text-ink">
          {t("hiring.title", "Hiring")}
        </h1>
        <p className="max-w-180 type-lead text-ink-mid">
          {t(
            "hiring.hero.intro",
            "We hire senior people across investment, development and client advisory — in Quy Nhon and Ho Chi Minh City."
          )}
        </p>
        {/* In-page anchor — no locale prefix needed, it never leaves the page. */}
        <ArrowLink href="#open-roles" className="min-h-11">
          {t("hiring.hero.cta", "View open roles")}
        </ArrowLink>
      </Container>
    </section>
  );
}
