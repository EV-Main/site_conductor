"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@evinvest/uikit";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "./focus";

const SWIPE_PX = 48;
const ARROW =
  "flex size-11 cursor-pointer items-center justify-center border border-ink-soft type-nav text-ink aria-disabled:cursor-default aria-disabled:border-border aria-disabled:text-ink-soft not-aria-disabled:hover:border-ink not-aria-disabled:hover:bg-ink not-aria-disabled:hover:text-background not-aria-disabled:active:bg-ink-mid not-aria-disabled:active:text-background";
const two = (n: number) => String(n).padStart(2, "0");

/**
 * One slide per column with the neighbour peeking past the edge, a counter,
 * a progress rule and arrows. The caller clips the overflow. The uikit
 * carousel has no touch gesture, so the swipe is added here. A slide that only
 * peeks is dimmed and its text is hidden: a cut word reads as a defect.
 */
export function PeekCarousel({
  head,
  labels,
  children,
}: {
  head: ReactNode;
  labels: { region: string; previous: string; next: string };
  children: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const slides = Children.toArray(children);
  const go = (to: number) =>
    setIndex(Math.min(slides.length - 1, Math.max(0, to)));

  return (
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-y-12">
      {head}
      <div
        className="min-w-0 touch-pan-y lg:col-span-2"
        onPointerDown={e => {
          startX.current = e.pointerType === "mouse" ? null : e.clientX;
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
        onPointerUp={e => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) >= SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <Carousel
          index={index}
          onIndexChange={setIndex}
          aria-label={labels.region}
          className={cn(
            "mr-10 lg:mr-0 [&_[data-slot=carousel-content]]:overflow-visible",
            FOCUS_RING
          )}
        >
          <CarouselContent className="-ml-3 duration-600 ease-(--ev-ease-out) motion-reduce:transition-none lg:-ml-6">
            {slides.map((slide, i) => (
              <CarouselItem key={i} className="pl-3 lg:pl-6">
                {/* Pointer only: the arrows are the accessible way to a slide. */}
                <div
                  className={cn("h-full", i !== index && "cursor-pointer")}
                  onClick={i === index ? undefined : () => go(i)}
                >
                  <div
                    inert={i !== index}
                    data-peek={i !== index}
                    className="group/slide h-full transition-opacity duration-600 data-[peek=true]:opacity-45"
                  >
                    {slide}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="flex items-center gap-4 lg:col-start-2 lg:row-start-1 lg:gap-5">
        <p aria-live="polite" className="type-label text-ink">
          {two(index + 1)} / {two(slides.length)}
        </p>
        <div aria-hidden className="h-px w-20 bg-border sm:w-30 lg:w-40">
          <div
            className="h-px bg-primary-ink transition-transform duration-600 ease-(--ev-ease-out) motion-reduce:transition-none"
            style={{
              width: `${100 / slides.length}%`,
              transform: `translateX(${index * 100}%)`,
            }}
          />
        </div>
        <button
          type="button"
          className={cn(ARROW, FOCUS_RING)}
          aria-label={labels.previous}
          // Not `disabled`: that drops keyboard focus to the body at the end.
          aria-disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <span aria-hidden>←</span>
        </button>
        <button
          type="button"
          className={cn(ARROW, FOCUS_RING)}
          aria-label={labels.next}
          aria-disabled={index === slides.length - 1}
          onClick={() => go(index + 1)}
        >
          <span aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
