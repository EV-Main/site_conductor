import { cn } from "@/shared/lib/utils";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { FOCUS_RING } from "@/shared/ui/focus";

import { PartnerLogo } from "./partner-logo";
import type { TourPartProps } from "./tour-stepper";

const CODE_URL = "https://github.com/EV-Main";
const two = (n: number) => String(n).padStart(2, "0");

export function TourNote({ copy, index, onSelect }: TourPartProps) {
  const step = copy.steps[index];
  const next = copy.steps[index + 1];
  if (!step) return null;
  return (
    <>
      <div className="flex flex-col items-start gap-5 lg:col-span-4">
        <div aria-live="polite" className="self-stretch">
          {/* Keyed, so that each step arrives; the live region itself stays. */}
          <div
            key={index}
            className="flex animate-in flex-col items-start gap-5 duration-300 fade-in-0"
          >
            <p className="type-label text-ink-soft">
              {copy.step} {two(index + 1)} / {two(copy.steps.length)}
            </p>
            <h2 className="type-h2 text-ink">{step.title}</h2>
            <PartnerLogo name={step.logo} />
            <p className="type-body text-ink-mid">{step.body}</p>
            <div className="self-stretch border-t border-border pt-4">
              <p className="type-label text-ink-soft">{step.whyTitle}</p>
              <p className="pt-1.5 type-body text-ink-mid">{step.why}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 self-stretch pt-2">
          {/* Both stay at the ends, with `aria-disabled`: a removed or
              `disabled` button drops the focus out of the dialog. */}
          <button
            type="button"
            aria-disabled={index === 0}
            onClick={() => index > 0 && onSelect(index - 1)}
            className={cn(
              "min-h-11 cursor-pointer type-nav text-ink-mid not-aria-disabled:hover:text-ink aria-disabled:cursor-default aria-disabled:text-ink-soft",
              FOCUS_RING
            )}
          >
            <span aria-hidden data-arrow="back">
              ←
            </span>{" "}
            {copy.previous}
          </button>
          <button
            type="button"
            aria-disabled={!next}
            onClick={() => next && onSelect(index + 1)}
            className={cn(
              "min-h-11 cursor-pointer text-left type-nav text-ink not-aria-disabled:active:text-ink-mid aria-disabled:cursor-default aria-disabled:text-ink-soft",
              FOCUS_RING
            )}
          >
            <span
              className={cn(
                "border-b pb-1.5 transition-colors",
                next ? "border-primary-ink" : "border-border"
              )}
            >
              {copy.next}
              {next && `: ${next.short}`}{" "}
              <span aria-hidden data-arrow>
                →
              </span>
            </span>
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:col-span-full lg:flex-row lg:items-center lg:justify-between lg:pt-2">
        <div className="flex flex-wrap items-center gap-4">
          <PartnerLogo name="github" />
          <ArrowLink href={CODE_URL}>{copy.code}</ArrowLink>
        </div>
        <p className="type-caption text-ink-soft">{copy.tooling}</p>
      </div>
    </>
  );
}
