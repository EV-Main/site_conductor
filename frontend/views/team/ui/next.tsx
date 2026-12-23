import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";

export function TeamNext({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section aria-labelledby="team-next" className="pb-(--band-py)">
      <Container>
        <div className="flex flex-col gap-6 border-t border-border pt-7 lg:flex-row lg:items-end lg:justify-between lg:pt-12">
          <h2 id="team-next" className="max-w-180 type-h2 text-ink">
            {t("team.next.title", "Work with us, or talk to us.")}
          </h2>
          <div className="flex shrink-0 flex-wrap gap-x-10 gap-y-2">
            <ArrowLink
              href={localePath(locale, "/hiring")}
              className="min-h-11"
            >
              {t("chrome.nav.hiring", "Hiring")}
            </ArrowLink>
            <ArrowLink
              href={localePath(locale, "/contact")}
              className="min-h-11"
            >
              {t("chrome.nav.contact", "Contact")}
            </ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
