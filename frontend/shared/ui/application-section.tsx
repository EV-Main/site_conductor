import type { ReactNode } from "react";
import { Container } from "@evinvest/uikit";

/** A form band: the pitch beside the form. */
export function ApplicationSection({
  id = "apply",
  flushTop = false,
  title,
  intro,
  footnote,
  extra,
  children,
}: {
  /** The band's anchor. */
  id?: string;
  /** Under a page hero, which already leaves the room above. */
  flushTop?: boolean;
  title: string;
  intro: string;
  footnote: string;
  extra?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={flushTop ? "pb-(--band-py)" : "py-(--band-py)"}
    >
      <Container>
        <div className="grid grid-cols-(--layout-cols) gap-x-(--layout-gap) gap-y-8 border-t border-border pt-7 lg:pt-12">
          <div className="col-span-full flex min-w-0 flex-col items-start gap-3 lg:col-span-5 lg:gap-5">
            <h2 id={`${id}-title`} className="type-h2 text-ink">
              {title}
            </h2>
            <p className="max-w-120 type-body text-ink-mid">{intro}</p>
            {extra}
            <p className="type-caption text-ink-soft">{footnote}</p>
          </div>
          <div className="col-span-full min-w-0 lg:col-span-6 lg:col-start-7">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
