import type { Locale } from "@evinvest/i18n";

import { ApplicationForm } from "@/features/job-application";
import { translate } from "@/shared/config/i18n";
import { ApplicationSection } from "@/shared/ui/application-section";

/** The general, vacancy-agnostic application. */
export function HiringApply({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <ApplicationSection
      title={t("apply.form.heading", "Tell us where you fit.")}
      intro={t(
        "apply.form.intro",
        "A few lines is enough — we read every note."
      )}
      footnote={t(
        "apply.form.footnote",
        "Reply within about two weeks · Quy Nhon · Ho Chi Minh City"
      )}
    >
      <ApplicationForm />
    </ApplicationSection>
  );
}
