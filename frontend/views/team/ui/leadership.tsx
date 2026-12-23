import Image from "next/image";
import { Container } from "@evinvest/uikit";
import type { Locale } from "@evinvest/i18n";

import { team } from "@/entities/team";
import { translate } from "@/shared/config/i18n";
import { Stagger, StaggerItem } from "@/shared/ui/motion";

export function TeamLeadership({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <section
      aria-labelledby="team-leadership"
      className="pt-4 pb-(--band-py) lg:pt-6"
    >
      <Container>
        <h2
          id="team-leadership"
          className="pb-4 type-label text-ink-soft lg:pb-5"
        >
          {t("team.leadership.eyebrow", "Leadership")}
        </h2>
        {team(t).map(member => (
          // One group per person, so each arrives when it is scrolled to.
          <Stagger key={member.name}>
            <StaggerItem className="grid grid-cols-(--layout-cols) items-start gap-x-(--layout-gap) gap-y-5 border-t border-border pt-6 pb-8 lg:py-12">
              <div className="relative col-span-full aspect-4/5 lg:col-span-4">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 26rem, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-full flex min-w-0 flex-col gap-2.5 lg:col-span-8 lg:col-start-5 lg:gap-4 lg:pl-10 xl:col-span-6">
                <h3 className="type-h1 text-ink">{member.name}</h3>
                <p className="type-label text-ink-soft">{member.role}</p>
                <p className="pt-3.5 type-body text-ink-mid lg:pt-8">
                  {member.bio}
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        ))}
      </Container>
    </section>
  );
}
