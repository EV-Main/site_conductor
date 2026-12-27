import type { Locale } from "@evinvest/i18n";

import { Directions } from "./directions";
import { Facts } from "./facts";
import { Hero } from "./hero";
import { HomeStructuredData } from "./home-structured-data";
import { Leadership } from "./leadership";
import { Research } from "./research";
import { Showcase } from "./showcase";
import { Thesis } from "./thesis";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <HomeStructuredData locale={locale} />
      <Hero locale={locale} />
      <Facts locale={locale} />
      <Thesis locale={locale} />
      <Directions locale={locale} />
      <Showcase locale={locale} />
      <Research locale={locale} />
      <Leadership locale={locale} />
    </>
  );
}
