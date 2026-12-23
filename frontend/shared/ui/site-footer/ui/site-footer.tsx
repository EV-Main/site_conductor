import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SITE } from "@/shared/config/site";

import { BrandLogo } from "../../brand-logo";
import { LinkColumns } from "./link-columns";
import { FooterOffices } from "./offices";
import { RiskBand } from "./risk-band";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <footer>
      <RiskBand locale={locale} />
      <Container className="flex flex-col gap-10 pt-12 pb-8 lg:gap-18 lg:pt-22 lg:pb-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-x-8">
          <div className="flex shrink-0 flex-col items-start gap-3">
            <BrandLogo variant="full" className="text-ink" />
            <p className="type-caption text-ink-soft">{SITE.alternateName}</p>
          </div>
          <LinkColumns locale={locale} />
        </div>
        <FooterOffices locale={locale} />
        <p className="border-t border-border pt-6 type-caption text-ink-soft lg:pt-8">
          {/* The build's year on a prerendered page, so no route turns dynamic. */}
          {t(
            "chrome.footer.copyright",
            "© {year} {name}. All rights reserved.",
            {
              year: String(new Date().getFullYear()),
              name: SITE.name,
            }
          )}
        </p>
      </Container>
    </footer>
  );
}
