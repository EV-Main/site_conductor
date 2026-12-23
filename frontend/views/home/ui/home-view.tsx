import type { Locale } from "@evinvest/i18n";

import { AsOf } from "./as-of";
import { Directions } from "./directions";
import { Facts } from "./facts";
import { Hero } from "./hero";
import { Leadership } from "./leadership";
import { Research } from "./research";
import { Showcase } from "./showcase";
import { Thesis } from "./thesis";

export function HomeView({
  locale,
  fontClassName,
}: {
  locale: Locale;
  /** Passed by the route: only app/ may reach the shell's font files. */
  fontClassName: string;
}) {
  return (
    <>
      <Hero locale={locale} />
      <AsOf locale={locale} />
      <Facts locale={locale} />
      <Thesis locale={locale} />
      <Directions locale={locale} />
      <Showcase locale={locale} fontClassName={fontClassName} />
      <Research locale={locale} />
      <Leadership locale={locale} />
    </>
  );
}
