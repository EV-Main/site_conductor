import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";

import { cn } from "@/shared/lib/utils";

import { BrandLogo } from "../../brand-logo";
import { FOCUS_RING } from "../../focus";

export function HomeLink({
  locale,
  fullFrom = "lg",
}: {
  locale: Locale;
  /** The bar passes `xl` when account actions leave no room between lg and xl. */
  fullFrom?: "lg" | "xl";
}) {
  return (
    <Link
      href={localePath(locale, "/")}
      className={cn("inline-flex py-3 text-ink", FOCUS_RING)}
    >
      <BrandLogo
        variant="compact"
        className={fullFrom === "lg" ? "lg:hidden" : "xl:hidden"}
      />
      <BrandLogo
        variant="full"
        className={fullFrom === "lg" ? "hidden lg:block" : "hidden xl:block"}
      />
    </Link>
  );
}
