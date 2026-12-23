import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { ASSETS } from "@/shared/config/assets";
import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { PeekCarousel } from "@/shared/ui/peek-carousel";
import { SectionTitle } from "@/shared/ui/section-title";

import { DirectionSlide } from "./direction-slide";

export function Directions({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section
      aria-labelledby="home-directions"
      className="overflow-hidden py-(--band-py)"
    >
      <Container>
        <PeekCarousel
          head={
            <SectionTitle
              eyebrow={t("home.directions.eyebrow", "Directions")}
              id="home-directions"
            >
              {t("home.directions.title", "Where the capital goes.")}
            </SectionTitle>
          }
          labels={{
            region: t("home.directions.label", "Fund directions"),
            previous: t("home.directions.previous", "Previous direction"),
            next: t("home.directions.next", "Next direction"),
          }}
        >
          <DirectionSlide
            image={ASSETS.quynhon_future}
            eyebrow={t("home.directions.estate.eyebrow", "01 — Real estate")}
            title={
              <>
                {t("home.directions.estate.title", "Coastal rentals,")}
                <br />
                <b className="font-medium">
                  {t("home.directions.estate.place", "Quy Nhon.")}
                </b>
              </>
            }
            body={t(
              "home.directions.estate.body",
              "Coastal land and operating rental estates in one district, bought and run by people who live there."
            )}
          />
          <DirectionSlide
            image={ASSETS.abstract_investment}
            eyebrow={t("home.directions.trading.eyebrow", "02 — Trading")}
            title={
              <b className="font-medium">
                {t("home.directions.trading.title", "Trading.")}
              </b>
            }
            body={t(
              "home.directions.trading.body",
              "A second, liquid sleeve of the fund; details to follow."
            )}
            action={
              <ArrowLink
                href={localePath(locale, "/publications/whitepaper")}
                className="min-h-11"
              >
                {t("home.directions.trading.link", "Read the strategy note")}
              </ArrowLink>
            }
          />
        </PeekCarousel>
      </Container>
    </section>
  );
}
