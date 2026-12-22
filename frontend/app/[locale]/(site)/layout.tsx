import type { ReactNode } from "react";
import { DEFAULT_LOCALE, isLocale } from "@evinvest/i18n";
import { SiteShell } from "@/application/layout";

// A route group, so the chrome does not change any URL. The coming-soon page
// stays outside it on purpose.
export default async function SiteLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <SiteShell locale={isLocale(locale) ? locale : DEFAULT_LOCALE}>
      {children}
    </SiteShell>
  );
}
