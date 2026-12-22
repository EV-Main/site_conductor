import { Mail, MapPin } from "lucide-react";
import { Container, Section } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { ContactForm } from "@/features/contact-message";
import type { Translate } from "@evinvest/i18n";
import { translate } from "@/shared/config/i18n";
import { cn } from "@/shared/lib/utils";
import { Accented } from "@/shared/ui/accented";
import { FOCUS_RING } from "@/shared/ui/focus";

import { ContactStructuredData } from "./contact-structured-data";

// The city name translates too ("Хошимин"), so it is a message rather than a
// literal interpolated into one.
const offices = (t: Translate) => [
  {
    city: t("contact.office.hq.city", "Quy Nhơn"),
    line: t("contact.office.hq.line", "Coastal HQ · Bình Định, Vietnam"),
  },
  {
    city: t("contact.office.hcmc.city", "Ho Chi Minh City"),
    line: t("contact.office.hcmc.line", "Investor relations · District 1"),
  },
];

function Channel({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="flex items-center gap-2 type-label text-ink-soft">
        <Mail aria-hidden className="size-3.5" />
        {label}
      </p>
      <a
        href={`mailto:${value}`}
        className={cn(
          "type-body text-ink transition-colors hover:text-primary-ink",
          FOCUS_RING
        )}
      >
        {value}
      </a>
    </div>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <>
      <ContactStructuredData />
      <Section className="px-0">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-5 type-label text-ink-soft">
                {t("contact.eyebrow", "Contact")}
              </p>
              <h1 className="type-h1 text-ink">
                <Accented
                  text={t("contact.title", "Let's *talk*.")}
                  className="italic text-primary-ink"
                />
              </h1>
              <p className="mt-5 max-w-md type-lead text-ink-mid">
                {t(
                  "contact.intro",
                  "Questions about a role, an investment, or one of our coastal developments? Send a note and a person — not a bot — will reply."
                )}
              </p>
              <div className="mt-9 flex flex-wrap gap-10">
                <Channel
                  label={t("contact.channel.general", "Email")}
                  value="admin@evinvest.ltd"
                />
              </div>
              <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
                {offices(t).map(office => (
                  <div key={office.city}>
                    <p className="flex items-center gap-2 type-label text-ink">
                      <MapPin aria-hidden className="size-3.5 text-ink-soft" />
                      {office.city}
                    </p>
                    <p className="mt-1 type-caption text-ink-soft">
                      {office.line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
