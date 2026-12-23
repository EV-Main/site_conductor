import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";

import { WHY_NOW, type WhyNowFigure } from "../model/why-now";

/** The figures behind the thesis. Absent until at least one has a value. */
export function WhyNow({ locale }: { locale: Locale }) {
  const figures = WHY_NOW.filter(figure => figure.value !== null);
  if (figures.length === 0) return null;

  const t = translate(locale);
  const labels: Record<WhyNowFigure["id"], string> = {
    fdi: t("home.thesis.whyNow.fdi", "FDI registered in Vietnam, 2025"),
    arrivals: t(
      "home.thesis.whyNow.arrivals",
      "International arrivals, Quy Nhon, 2025"
    ),
    approvals: t(
      "home.thesis.whyNow.approvals",
      "Coastal land-use approvals, 2019–2026"
    ),
  };
  return (
    <div className="pt-2 lg:pt-6">
      <h3 className="type-label text-ink-soft">
        {t("home.thesis.whyNow.title", "Why now")}
      </h3>
      <dl className="mt-3 lg:mt-4">
        {figures.map(figure => (
          <div
            key={figure.id}
            className="flex items-baseline justify-between gap-6 border-t border-border py-3.5 lg:py-4"
          >
            <dt className="min-w-0 type-caption text-ink-mid">
              {labels[figure.id]}
            </dt>
            {/* [1] and [2] are the footnotes under the facts strip. */}
            <dd className="shrink-0 type-h3 text-ink">{figure.value} [3]</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-border pt-3 type-caption text-ink-soft">
        {t(
          "home.thesis.whyNow.source",
          "[3] Source: Vietnam Coastal Macro Report 2026 (EV Research, May 2026)."
        )}
      </p>
    </div>
  );
}
