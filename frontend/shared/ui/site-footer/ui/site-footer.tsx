import { Container, Logo } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SITE } from "@/shared/config/site";

import { LinkColumns } from "./link-columns";
import { FooterOffices } from "./offices";
import { RiskBand } from "./risk-band";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <footer>
      <RiskBand locale={locale} />
      <Container className="flex flex-col gap-10 pt-12 pb-8 lg:grid lg:grid-cols-(--layout-cols) lg:gap-x-(--layout-gap)">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <Logo className="site-logo-full h-8.5 text-ink" />
          <span className="sr-only">{SITE.name}</span>
          <p className="type-caption text-ink-soft">{SITE.alternateName}</p>
        </div>
        <LinkColumns locale={locale} />
        <FooterOffices locale={locale} />
        <p className="border-t border-border pt-6 type-caption text-ink-soft lg:col-span-12">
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
