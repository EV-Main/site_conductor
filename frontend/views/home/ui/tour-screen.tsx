import Image from "next/image";

import { ASSETS } from "@/shared/config/assets";
import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import type { TourPartProps } from "./tour-stepper";

/** Where each step's hotspot sits on the desktop screenshot, percent. */
const SPOTS = [
  { x: 18.1, y: 82 },
  { x: 34, y: 4 },
  { x: 90.2, y: 18.8 },
  { x: 52.7, y: 88.7 },
  { x: 55.4, y: 47 },
];

export function TourScreen({ copy, index, onSelect }: TourPartProps) {
  const spot = SPOTS[index] ?? { x: 50, y: 50 };
  // The first step is signing in, which the phone shows on the profile screen.
  const crop = index === 0 ? { x: 97, y: 95 } : spot;
  return (
    <>
      <div className="relative h-45 shrink-0 overflow-hidden border border-border lg:hidden">
        <Image
          src={
            index === 0
              ? ASSETS.cabinet_profile_desktop
              : ASSETS.cabinet_home_desktop
          }
          alt={copy.screen}
          fill
          sizes="250vw"
          className="object-cover"
          style={{
            transform: `scale(${index === 0 ? 3.7 : 2.5})`,
            transformOrigin: `${crop.x}% ${crop.y}%`,
          }}
        />
      </div>
      <div className="col-span-8 hidden self-start border border-border lg:block">
        <div className="relative aspect-8/5">
          <Image
            src={ASSETS.cabinet_home_desktop}
            alt={copy.screen}
            fill
            sizes="66vw"
            className="object-cover"
          />
          {copy.steps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              aria-label={`${copy.step} ${i + 1}: ${step.short}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => onSelect(i)}
              style={{ left: `${SPOTS[i]?.x}%`, top: `${SPOTS[i]?.y}%` }}
              className={cn(
                "absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full",
                FOCUS_RING
              )}
            >
              <span
                className={cn(
                  "flex size-7.5 items-center justify-center rounded-full type-caption",
                  i === index
                    ? "border-3 border-primary-ink bg-ink text-background"
                    : "border border-ink bg-background text-ink"
                )}
              >
                {i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
