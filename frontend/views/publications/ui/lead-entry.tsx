"use client";

import { localePath, type Locale } from "@evinvest/i18n";
import { useT } from "@evinvest/i18n/react";
import { Container } from "@evinvest/uikit";

import { toPlateCover, type Publication } from "@/entities/publication";
import { cn } from "@/shared/lib/utils";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { MediaPlate } from "@/shared/ui/media-plate";

import { ctaFor, factsOf, href } from "../model/presentation";

/** The newest entry, given the room to be read rather than scanned. */
export function LeadEntry({
  publication,
  className,
  id,
  locale,
}: {
  publication: Publication;
  className?: string;
  id: string;
  locale: Locale;
}) {
  const t = useT();
  const cover = toPlateCover(publication);
  const facts = factsOf(publication, locale, t);
  const { author, role, quote } = publication;

  return (
    <Container className="pt-10 lg:pt-18">
      <article
        id={id}
        className={cn(
          "grid grid-cols-(--layout-cols) items-start gap-x-(--layout-gap) gap-y-7",
          className
        )}
      >
        <div className="col-span-full flex min-w-0 flex-col items-start gap-4 lg:col-span-7 lg:gap-6">
          <p className="type-label text-ink-soft">
            {facts.kind}
            {facts.category && (
              <span className="hidden lg:inline"> · {facts.category}</span>
            )}
            {" · "}
            {facts.date}
            {facts.pages && ` · ${facts.pages}`}
            {facts.minutes && (
              <span className="hidden lg:inline"> · {facts.minutes}</span>
            )}
          </p>
          <h2 className="w-full type-h1 break-words text-ink">{publication.title}</h2>
          <p className="type-body text-ink-mid">{publication.dek}</p>
          {author && (
            <p className="type-caption text-ink-soft">
              {role ? `${author} · ${role}` : author}
            </p>
          )}
          <ArrowLink
            href={localePath(locale, href(publication))}
            className="pt-4 lg:pt-0"
          >
            {ctaFor(publication, t)}
          </ArrowLink>
        </div>
        {(cover || quote) && (
          <div className="col-span-full flex min-w-0 flex-col gap-7 lg:col-span-4 lg:col-start-9">
            {cover && (
              <MediaPlate cover={cover} caption={publication.cover?.caption} />
            )}
            {quote && (
              <blockquote className="border-t border-border pt-5 type-h3 text-ink-mid lg:pt-8">
                <q>{quote}</q>
              </blockquote>
            )}
          </div>
        )}
      </article>
    </Container>
  );
}
