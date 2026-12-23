import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { CABINET_LOGIN_URL } from "@/shared/config/site";
import { cn } from "@/shared/lib/utils";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { FOCUS_RING } from "@/shared/ui/focus";

import { Headline } from "./headline";
import { TerrainHero } from "./terrain-hero";

export function Hero({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section>
      <TerrainHero
        label={
          <>
            <span className="type-h3 italic">E[V]</span>
            <span className="type-caption text-ink-soft">
              {t("home.hero.evNote", "expected value")}
            </span>
          </>
        }
        footer={
          <p className="border-t border-border pt-4 type-caption text-ink-soft">
            {t(
              "home.hero.methodology",
              "Illustrative — a simulated probability surface, not fund performance."
            )}
          </p>
        }
      >
        <div className="grid grid-cols-(--layout-cols) items-end gap-x-(--layout-gap) gap-y-6 pt-9 lg:pt-28">
          <div className="col-span-full min-w-0 lg:col-span-8">
            <Headline
              first={
                <>
                  <b className="font-medium">
                    {t("home.hero.headline.strong", "Expected")}
                  </b>{" "}
                  {t("home.hero.headline.rest", "value,")}
                </>
              }
              second={t("home.hero.headline.second", "on the ground.")}
            />
          </div>
          <div className="col-span-full flex flex-col items-start gap-6 lg:col-span-4 lg:gap-8">
            <p className="type-lead text-ink">
              {t(
                "home.hero.lead",
                "Expected Value Investment is a Quy Nhon–based fund for Vietnam’s coastal real estate"
              )}
              <sup className="type-caption text-ink-soft">[1]</sup>
            </p>
            <div className="flex flex-wrap gap-x-10 gap-y-3.5">
              {/* The box of the quiet link beside it, so both rules line up. */}
              <ArrowLink
                href={CABINET_LOGIN_URL}
                className="min-h-11 items-center pb-0"
              >
                {t("home.hero.cabinet", "Open the cabinet")}
              </ArrowLink>
              <Link
                href={localePath(locale, "/publications/whitepaper")}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2.5 border-b border-border type-nav text-ink-mid hover:text-ink",
                  FOCUS_RING
                )}
              >
                {t("home.hero.whitepaper", "Read the whitepaper")}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </TerrainHero>
    </section>
  );
}
