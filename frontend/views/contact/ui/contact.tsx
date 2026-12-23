import type { Locale } from "@evinvest/i18n";

import { ContactForm } from "@/features/contact-message";
import { translate } from "@/shared/config/i18n";
import { ApplicationSection } from "@/shared/ui/application-section";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { OfficesSection } from "@/shared/ui/offices-section";
import { PageHero } from "@/shared/ui/page-hero";

import { ContactStructuredData } from "./contact-structured-data";

const EMAIL = "admin@evinvest.ltd";

export function ContactView({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <>
      <ContactStructuredData />
      <PageHero
        title={t("nav.contact", "Contact")}
        intro={t(
          "contact.intro",
          "Questions about a role, an investment, or one of our coastal developments? Send a note and a person — not a bot — will reply."
        )}
      />
      <ApplicationSection
        id="message"
        flushTop
        title={t("contact.title", "Let's talk.")}
        intro={t("contact.form.intro", "Prefer email? Write to us directly.")}
        extra={
          <ArrowLink href={`mailto:${EMAIL}`} className="min-h-11">
            {EMAIL}
          </ArrowLink>
        }
        footnote={t(
          "contact.form.footnote",
          "We reply personally, usually within two business days."
        )}
      >
        <ContactForm />
      </ApplicationSection>
      <OfficesSection locale={locale} />
    </>
  );
}
