import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";

import { ArrowLink } from "../../arrow-link";

export function RiskBand({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <div className="border-y border-border">
      <Container className="flex flex-col gap-6 py-12 lg:grid lg:grid-cols-(--layout-cols) lg:gap-x-(--layout-gap)">
        <p className="type-h3 text-ink lg:col-span-5">
          {t(
            "chrome.footer.riskHeadline",
            "Investing involves risk, including loss of capital."
          )}
        </p>
        <div className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7">
          <p className="type-caption text-ink-mid">
            {t(
              "chrome.footer.riskDisclaimer",
              "The value of allocation units can fall as well as rise. You may get back less than you invested, and you may lose the whole amount. Nothing on the Platform is a guarantee of return or of the preservation of capital."
            )}
          </p>
          <ArrowLink href={localePath(locale, "/risk")}>
            {t("chrome.footer.riskLink", "Read the risk disclosure")}
          </ArrowLink>
        </div>
      </Container>
    </div>
  );
}
