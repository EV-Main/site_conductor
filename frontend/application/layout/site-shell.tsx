import type { ReactNode } from "react";
import type { Locale } from "@evinvest/i18n";

import { fontSourceSerif } from "@/application/styles/fonts/source-serif";
import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";
import { SiteFooter } from "@/shared/ui/site-footer";
import { SiteHeader } from "@/shared/ui/site-header";

/** The redesign scope with its header and footer around one page. */
export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = translate(locale);
  return (
    <div
      data-redesign
      className={cn(fontSourceSerif.variable, "flex min-h-svh flex-col")}
    >
      <a
        href="#main"
        className={cn(
          "sr-only type-nav text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-background focus:px-4 focus:py-3",
          FOCUS_RING
        )}
      >
        {t("chrome.skipToContent", "Skip to content")}
      </a>
      <SiteHeader locale={locale} fontClassName={fontSourceSerif.variable} />
      <main id="main" tabIndex={-1} className="flex-1 outline-hidden">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
