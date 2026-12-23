"use client";

import { useState } from "react";
import {
  buttonVariants,
  Container,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@evinvest/uikit";

import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

import type { TourCopy } from "./showcase-copy";
import { TourNote } from "./tour-note";
import { TourScreen } from "./tour-screen";
import { TourStepper } from "./tour-stepper";

// The uikit's centred card turned into a full screen; on a phone it stops
// short of the top, as a bottom sheet does.
const SHEET =
  "top-auto bottom-0 left-0 flex h-[calc(100dvh-2rem)] max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 border-t border-border bg-secondary p-0 sm:max-w-none lg:h-dvh lg:border-0 lg:bg-background data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100 motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

export function ShowcaseTour({
  copy,
  fontClassName,
}: {
  copy: TourCopy;
  /** The redesign's font class: the portal renders outside the shell's scope. */
  fontClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <Dialog
      open={open}
      onOpenChange={next => {
        setOpen(next);
        if (next) setIndex(0);
      }}
    >
      <DialogTrigger
        type="button"
        aria-haspopup="dialog"
        className={buttonVariants({
          variant: "outline",
          size: "touch",
          className:
            "h-auto min-h-11 w-full rounded-none border-ink-soft px-5.5 py-3 text-ink shadow-none lg:w-fit",
        })}
      >
        <span className="type-nav">{copy.open}</span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        aria-label={copy.heading}
        data-redesign
        className={cn(SHEET, fontClassName)}
      >
        <div className="shrink-0 border-b border-border">
          <Container className="flex min-h-16 items-center justify-between gap-4 lg:min-h-22">
            <p className="type-label text-ink-soft">{copy.heading}</p>
            <DialogClose
              type="button"
              className={cn(
                "min-h-11 shrink-0 cursor-pointer pl-3 type-nav text-ink",
                FOCUS_RING
              )}
            >
              {copy.close} <span aria-hidden>✕</span>
            </DialogClose>
          </Container>
        </div>
        <Container className="flex shrink-0 flex-col gap-5 py-5 lg:grid lg:grid-cols-(--layout-cols) lg:gap-x-(--layout-gap) lg:py-14">
          <TourStepper copy={copy} index={index} onSelect={setIndex} />
          <TourScreen copy={copy} index={index} onSelect={setIndex} />
          <TourNote copy={copy} index={index} onSelect={setIndex} />
        </Container>
      </DialogContent>
    </Dialog>
  );
}
