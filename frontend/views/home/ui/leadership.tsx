import Image from "next/image";
import { Container } from "@evinvest/uikit";
import { localePath, type Locale } from "@evinvest/i18n";

import { team } from "@/entities/team";
import { translate } from "@/shared/config/i18n";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { SectionTitle } from "@/shared/ui/section-title";
import { Stagger, StaggerItem } from "@/shared/ui/motion";

export function Leadership({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const link = (
    <ArrowLink href={localePath(locale, "/team")} className="min-h-11">
      {t("home.leadership.link", "Meet the team")}
    </ArrowLink>
  );
  return (
    <section aria-labelledby="home-leadership" className="py-(--band-py)">
      <Container className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-6">
          <SectionTitle
            eyebrow={t("home.leadership.eyebrow", "Leadership")}
            id="home-leadership"
          >
            {t("home.leadership.title.first", "Accountable")}
            <br />
            {t("home.leadership.title.second", "for the fund.")}
          </SectionTitle>
          <div className="hidden lg:block">{link}</div>
        </div>
        <Stagger className="grid grid-cols-2 gap-4 lg:w-3/5 lg:shrink-0 lg:gap-6 xl:w-170">
          {team(t).map(member => (
            <StaggerItem
              key={member.name}
              className="flex min-w-0 flex-col gap-1.5 lg:gap-2"
            >
              <div className="relative mb-1.5 aspect-4/5 lg:mb-3">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 21rem, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="type-h3 text-ink">{member.name}</h3>
              <p className="type-caption text-ink-soft">{member.role}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="lg:hidden">{link}</div>
      </Container>
    </section>
  );
}
