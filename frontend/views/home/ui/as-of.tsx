import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";

/** Updated by hand, together with the figures it dates. */
export function AsOf({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <Container className="pt-7 lg:pt-10">
      <p className="border-t border-border pt-4 type-caption text-ink lg:pt-6">
        {t("home.asOf.date", "As of 18 Sep 2026")}
      </p>
    </Container>
  );
}
