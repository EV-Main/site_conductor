import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { SectionTitle } from "@/shared/ui/section-title";

import { LogoStrip } from "./logo-strip";
import { tourCopy } from "./showcase-copy";
import { ShowcaseScreen } from "./showcase-screen";
import { ShowcaseTour } from "./showcase-tour";

export function Showcase({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const teaser = [
    t(
      "home.showcase.step.signIn",
      "Sign in with Google and verify your identity."
    ),
    t(
      "home.showcase.step.subscribe",
      "Subscribe to allocation units at the posted NAV."
    ),
    t(
      "home.showcase.step.follow",
      "Follow NAV, reports and payouts in the cabinet."
    ),
  ];
  return (
    <section aria-labelledby="home-showcase" className="pb-(--band-py)">
      <Container className="grid gap-8 lg:gap-14 xl:grid-cols-[24rem_1fr] xl:gap-14 min-[90rem]:grid-cols-[27.5rem_1fr] min-[90rem]:gap-16">
        {/* Between lg and xl the text is a two-column band over the screen. */}
        <div className="flex min-w-0 flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-x-16 xl:flex xl:gap-6">
          <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
            <SectionTitle
              eyebrow={t("home.showcase.eyebrow", "Inside the cabinet")}
              id="home-showcase"
            >
              {t("home.showcase.title.first", "Your investment,")}
              <br />
              {t("home.showcase.title.second", "in full view.")}
            </SectionTitle>
            <p className="type-body text-ink-mid">
              {t(
                "home.showcase.body",
                "The cabinet is where the fund reports to you: what you hold, how it has been valued, where you stand on verification. These are its actual screens, with demo data."
              )}
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
            <ol>
              {teaser.map((step, i) => (
                <li
                  key={step}
                  className={cn(
                    "flex items-baseline gap-5 border-t py-5",
                    i === 0
                      ? "border-primary-ink text-ink"
                      : "border-border text-ink-soft"
                  )}
                >
                  <span className="w-7 type-label">0{i + 1}</span>
                  <span className="flex-1 type-lead">{step}</span>
                </li>
              ))}
            </ol>
            <ShowcaseTour copy={tourCopy(t)} />
          </div>
        </div>
        {/* Level with the heading, not with the eyebrow above it. */}
        <div className="min-w-0 xl:pt-10">
          <ShowcaseScreen
            alt={t(
              "home.showcase.image",
              "Cabinet home: portfolio value and NAV, demo data"
            )}
            caption={t(
              "home.showcase.caption",
              "Cabinet home, live screen, demo data."
            )}
          />
        </div>
      </Container>
      <div className="pt-10 lg:pt-18">
        <LogoStrip
          caption={t("home.showcase.stack", "What your money runs on")}
        />
      </div>
    </section>
  );
}
