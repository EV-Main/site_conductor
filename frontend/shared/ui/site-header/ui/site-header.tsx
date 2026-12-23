import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import {
  INVESTOR_LOGIN,
  LEGAL_NAV,
  OPEN_ACCOUNT,
  PRIMARY_NAV,
  resolveNav,
} from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";
import { AccountActions } from "./account-actions";
import { HomeLink } from "./home-link";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const primary = resolveNav(PRIMARY_NAV, locale, t);
  const [login] = resolveNav([INVESTOR_LOGIN], locale, t);
  const [openAccount] = resolveNav([OPEN_ACCOUNT], locale, t);
  // With account links the Russian bar needs tight gaps up to the full width.
  const crowded = Boolean(login || openAccount);
  const mainLabel = t("chrome.header.mainNav", "Main");
  return (
    // Sticky below lg only: a phone page is long, and the menu is its way out.
    <header className="site-header bar-rule sticky top-0 z-20 border-b border-transparent bg-background lg:static">
      {/* Equal side columns keep the nav centred. */}
      <Container
        className={cn(
          "flex h-16 items-center justify-between gap-4 lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr]",
          // Full logo and both actions fill the bar: equal side columns would
          // leave "Investor login" closer to the nav than its own items are.
          crowded &&
            "xl:grid-cols-[auto_auto_auto] min-[90rem]:grid-cols-[1fr_auto_1fr]"
        )}
      >
        <HomeLink locale={locale} fullFrom={crowded ? "xl" : "lg"} />
        <nav aria-label={mainLabel} className="hidden lg:block">
          <NavLinks
            sliding
            items={primary}
            className={cn(
              "flex gap-5",
              crowded ? "xl:gap-4 min-[90rem]:gap-9" : "xl:gap-9"
            )}
            linkClassName={cn(
              "inline-block py-2 type-nav text-ink-mid hover:text-ink aria-[current=page]:text-ink",
              FOCUS_RING
            )}
          />
        </nav>
        <div className="flex items-center gap-4 lg:justify-self-end min-[90rem]:gap-8">
          <AccountActions login={login} openAccount={openAccount} />
          <div className="lg:hidden">
            <MobileMenu
              brand={<HomeLink locale={locale} />}
              primary={primary}
              secondary={[
                ...resolveNav([INVESTOR_LOGIN, OPEN_ACCOUNT], locale, t),
                ...resolveNav(LEGAL_NAV, locale, t),
              ]}
              labels={{
                open: t("chrome.header.menu", "Menu"),
                close: t("chrome.header.close", "Close"),
                dialog: t("chrome.header.menuTitle", "Site menu"),
              }}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
