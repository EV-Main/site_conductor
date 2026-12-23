import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/ui/motion";
import { SectionTitle } from "@/shared/ui/section-title";

import { LogoStrip } from "./logo-strip";
import { tourCopy } from "./showcase-copy";
import { ShowcaseScreen } from "./showcase-screen";
import { ShowcaseTour } from "./showcase-tour";

export function Showcase({
  locale,
  fontClassName,
}: {
  locale: Locale;
  fontClassName: string;
}) {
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
    <section
      aria-labelledby="home-showcase"
      className="overflow-hidden pb-(--band-py)"
    >
      <Container className="grid gap-7 lg:grid-cols-[27.5rem_1fr] lg:gap-16">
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
          <ShowcaseTour copy={tourCopy(t)} fontClassName={fontClassName} />
        </div>
        <Reveal className="min-w-0">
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
        </Reveal>
      </Container>
      <div className="pt-7 lg:pt-18">
        <LogoStrip
          caption={t("home.showcase.stack", "What your money runs on")}
        />
      </div>
    </section>
  );
}
