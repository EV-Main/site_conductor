import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";

import { ArrowLink } from "../../arrow-link";

export function RiskBand({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <div className="border-y border-border">
      <Container className="flex flex-col gap-6 py-12 lg:grid lg:grid-cols-[560fr_616fr] lg:gap-x-22 lg:py-18">
        <p className="type-h3 text-ink">
          {t(
            "chrome.footer.riskHeadline",
            "Investing involves risk, including loss of capital."
          )}
        </p>
        <div className="flex flex-col gap-5">
          <p className="type-caption text-ink-mid">
            {t(
              "chrome.footer.riskDisclaimer",
              "Target returns, including the target IRR shown on this site, are objectives — not forecasts or guarantees. Units are illiquid and redemptions may be restricted. NAV is an accounting mark posted by the fund. Nothing here is an offer or solicitation where it would be unlawful."
            )}
          </p>
          <ArrowLink
            href={localePath(locale, "/risk")}
            // A taller hit area below lg that moves nothing.
            className="-mt-4 pt-4 lg:mt-0 lg:pt-0"
          >
            {t("chrome.footer.riskLink", "Read the risk disclosure")}
          </ArrowLink>
        </div>
      </Container>
    </div>
  );
}
