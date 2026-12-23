import type { Locale } from "@evinvest/i18n";

import { TeamHero } from "./hero";
import { TeamLeadership } from "./leadership";
import { TeamNext } from "./next";
import { OfficesSection } from "@/shared/ui/offices-section";
import { TeamPhilosophy } from "./philosophy";
import { TeamStructuredData } from "./team-structured-data";

// Fully static (no backend data), so it prerenders and is indexable. The (site)
// layout owns the header, footer and <main>.
export function TeamPageView({ locale }: { locale: Locale }) {
  return (
    <>
      <TeamStructuredData locale={locale} />
      <TeamHero locale={locale} />
      <TeamLeadership locale={locale} />
      <TeamPhilosophy locale={locale} />
      <OfficesSection locale={locale} />
      <TeamNext locale={locale} />
    </>
  );
}
