import type { Locale } from "@evinvest/i18n";
import { ApplicationForm } from "@/features/job-application";
import type { VacancyDetail } from "@/entities/vacancy";
import { translate } from "@/shared/config/i18n";
import { ApplicationSection } from "@/shared/ui/application-section";
import { DashList } from "./dash-list";

/** Closing apply band — reassurance copy beside the role-mode application form
 *  (the universal form with its role block injected). */
export function VacancyApply({
  vacancy,
  locale,
}: {
  vacancy: VacancyDetail;
  locale: Locale;
}) {
  const t = translate(locale);
  return (
    <ApplicationSection
      title={t("vacancy.apply.title", "Send your application.")}
      intro={t(
        "vacancy.apply.intro",
        "Tell us where you'd fit on the {role} role. A few lines is enough — we read every note and reply within about two weeks.",
        { role: vacancy.title }
      )}
      footnote={t(
        "apply.form.footnote",
        "Reply within about two weeks · Quy Nhon · Ho Chi Minh City"
      )}
      extra={
        <DashList
          items={[
            t(
              "vacancy.apply.point1",
              "No cover-letter theatre — your work speaks."
            ),
            t("vacancy.apply.point2", "You'll hear back either way."),
            t("vacancy.apply.point3", "Questions first? admin@evinvest.ltd"),
          ]}
        />
      }
    >
      <ApplicationForm
        vacancy={{
          slug: vacancy.slug,
          title: vacancy.title,
          requirements: vacancy.requirements,
          screeningQuestion: vacancy.screening_question,
        }}
      />
    </ApplicationSection>
  );
}
