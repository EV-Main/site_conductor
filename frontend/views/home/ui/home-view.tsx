import type { Locale } from "@evinvest/i18n";

import { AsOf } from "./as-of";
import { Directions } from "./directions";
import { Facts } from "./facts";
import { Hero } from "./hero";
import { Leadership } from "./leadership";
import { Research } from "./research";
import { Showcase } from "./showcase";
import { Thesis } from "./thesis";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <AsOf locale={locale} />
      <Facts locale={locale} />
      <Thesis locale={locale} />
      <Directions locale={locale} />
      <Showcase locale={locale} />
      <Research locale={locale} />
      <Leadership locale={locale} />
    </>
  );
}
