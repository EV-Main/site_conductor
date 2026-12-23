import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { PageHero } from "@/shared/ui/page-hero";

export function HiringHero({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <PageHero
      title={t("hiring.title", "Hiring")}
      intro={t(
        "hiring.hero.intro",
        "We hire senior people across investment, development and client advisory — in Quy Nhon and Ho Chi Minh City."
      )}
    >
      {/* In-page anchor — no locale prefix needed, it never leaves the page. */}
      <ArrowLink href="#open-roles" className="min-h-11">
        {t("hiring.hero.cta", "View open roles")}
      </ArrowLink>
    </PageHero>
  );
}
