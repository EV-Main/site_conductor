import Link from "next/link";
import { Logo } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { SITE } from "@/shared/config/site";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";

export function HomeLink({ locale }: { locale: Locale }) {
  return (
    <Link
      href={localePath(locale, "/")}
      aria-label={SITE.name}
      className={cn("inline-flex py-3 text-ink", FOCUS_RING)}
    >
      <Logo className="site-logo-compact h-5.25 lg:hidden" />
      <Logo className="site-logo-full hidden h-8.5 lg:inline-block" />
    </Link>
  );
}
