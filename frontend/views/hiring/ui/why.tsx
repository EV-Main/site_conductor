import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { SectionTitle } from "@/shared/ui/section-title";

function Reason({ title, body }: { title: string; body: string }) {
  return (
    <li className="col-span-full flex min-w-0 flex-col gap-2.5 border-t border-border py-5 lg:col-span-6 lg:pt-8 lg:pb-10">
      <h3 className="type-h3 text-ink">{title}</h3>
      <p className="max-w-120 type-body text-ink-mid">{body}</p>
    </li>
  );
}

export function HiringWhy({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section aria-labelledby="hiring-why" className="py-(--band-py)">
      <Container className="flex flex-col gap-7 lg:gap-12">
        <SectionTitle
          eyebrow={t("hiring.why.eyebrow", "Why join")}
          id="hiring-why"
        >
          {t("hiring.why.title", "Why join now.")}
        </SectionTitle>
        <ul className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap)">
          <Reason
            title={t("hiring.why.focus.title", "Focus")}
            body={t(
              "hiring.why.focus.body",
              "One thesis, one market: full concentration on coastal Vietnam."
            )}
          />
          <Reason
            title={t("hiring.why.rigor.title", "Institutional rigour")}
            body={t(
              "hiring.why.rigor.body",
              "Data-driven research and underwriting on assets you can stand in front of."
            )}
          />
          <Reason
            title={t("hiring.why.scale.title", "Ground-floor scale")}
            body={t(
              "hiring.why.scale.body",
              "Join early. Your work compounds into the fund's track record — and your own."
            )}
          />
          <Reason
            title={t("hiring.why.upside.title", "Aligned upside")}
            body={t(
              "hiring.why.upside.body",
              "Senior contributors share in the carry they help create."
            )}
          />
        </ul>
      </Container>
    </section>
  );
}
