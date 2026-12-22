import { Container } from "@evinvest/uikit";
import { localePath, type Locale, type Translate } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import {
  LEGAL_NAV,
  PRIMARY_NAV,
  type NavEntry,
} from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";
import { HeaderActions } from "../../header-actions";
import { HomeLink } from "./home-link";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

const resolve = (entries: NavEntry[], locale: Locale, t: Translate) =>
  entries.map(({ path, label }) => ({
    path,
    href: localePath(locale, path),
    label: label(t),
  }));

/** `fontClassName` is for the menu's portal; only app layers own font files. */
export function SiteHeader({
  locale,
  fontClassName,
}: {
  locale: Locale;
  fontClassName: string;
}) {
  const t = translate(locale);
  const primary = resolve(PRIMARY_NAV, locale, t);
  const mainLabel = t("chrome.header.mainNav", "Main");
  return (
    <header>
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-24 lg:justify-start lg:gap-12">
        <HomeLink locale={locale} />
        <nav aria-label={mainLabel} className="hidden lg:block">
          <NavLinks
            items={primary}
            className="flex gap-8"
            linkClassName={cn(
              "inline-block py-2 type-nav text-ink-mid hover:text-ink aria-[current=page]:text-ink",
              FOCUS_RING
            )}
          />
        </nav>
        <div className="flex items-center gap-4 lg:ml-auto">
          <HeaderActions />
          <div className="lg:hidden">
            <MobileMenu
              brand={<HomeLink locale={locale} />}
              primary={primary}
              secondary={resolve(LEGAL_NAV, locale, t)}
              fontClassName={fontClassName}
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
