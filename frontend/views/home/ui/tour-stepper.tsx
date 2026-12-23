import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import type { TourCopy } from "./showcase-copy";

export type TourPartProps = {
  copy: TourCopy;
  index: number;
  onSelect: (index: number) => void;
};

/** The phone's step switch; on a desktop the hotspots take its place. */
export function TourStepper({ copy, index, onSelect }: TourPartProps) {
  return (
    <ol className="flex lg:hidden">
      {copy.steps.map((step, i) => (
        <li key={step.title} className="flex-1">
          <button
            type="button"
            aria-label={`${copy.step} ${i + 1}: ${step.short}`}
            aria-current={i === index ? "step" : undefined}
            onClick={() => onSelect(i)}
            className={cn(
              "min-h-11 w-full cursor-pointer py-3 type-nav",
              i === index
                ? "border-b-2 border-primary-ink text-ink"
                : "border-b border-border text-ink-soft",
              FOCUS_RING
            )}
          >
            {i + 1}
          </button>
        </li>
      ))}
    </ol>
  );
}
