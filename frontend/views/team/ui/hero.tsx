import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { PageHero } from "@/shared/ui/page-hero";

export function TeamHero({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <PageHero
      title={t("team.title", "Team")}
      intro={t(
        "team.intro",
        "Investment, risk and technology specialists building institutional access to Vietnam’s coastal real estate — from an office in Quy Nhon."
      )}
    />
  );
}
