"use client";

import { useState } from "react";
import {
  Container,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@evinvest/uikit";

import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";
import { outlineButtonClass } from "@/shared/ui/outline-button-link";

import type { TourCopy } from "./showcase-copy";
import { TourNote } from "./tour-note";
import { TourScreen } from "./tour-screen";
import { TourStepper } from "./tour-stepper";

// The uikit's centred card turned into a full screen; on a phone it stops
// short of the top and slides up from the bottom edge, as a bottom sheet does.
const SHEET =
  "top-auto bottom-0 left-0 flex h-[calc(100dvh-2rem)] max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto overscroll-contain rounded-none border-0 border-t border-border bg-secondary p-0 sm:max-w-none lg:h-dvh lg:border-0 lg:bg-background ease-(--ev-ease-out) data-[state=closed]:duration-200 data-[state=closed]:zoom-out-100 data-[state=closed]:slide-out-to-bottom data-[state=open]:duration-400 data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-bottom lg:data-[state=closed]:slide-out-to-bottom-4 lg:data-[state=open]:slide-in-from-bottom-4 motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

export function ShowcaseTour({ copy }: { copy: TourCopy }) {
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
        className={outlineButtonClass("w-full lg:w-fit")}
      >
        <span className="type-nav">{copy.open}</span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        aria-label={copy.heading}
        // A portal renders outside the shell's scope.
        data-redesign
        className={SHEET}
      >
        <div className="sticky top-0 z-10 shrink-0 border-b border-border bg-secondary lg:bg-background">
          <Container className="flex min-h-16 items-center justify-between gap-4 lg:min-h-22">
            <p className="type-label text-ink-soft">{copy.heading}</p>
            <DialogClose
              type="button"
              className={cn(
                "min-h-11 shrink-0 cursor-pointer pl-3 type-nav text-ink hover:text-ink-mid active:text-ink-soft",
                FOCUS_RING
              )}
            >
              {copy.close} <span aria-hidden>✕</span>
            </DialogClose>
          </Container>
        </div>
        <Container className="flex shrink-0 flex-col gap-5 pt-3 pb-8 lg:grid lg:grid-cols-(--layout-cols) lg:gap-x-(--layout-gap) lg:pt-14 lg:pb-14">
          <TourStepper copy={copy} index={index} onSelect={setIndex} />
          <TourScreen copy={copy} index={index} onSelect={setIndex} />
          <TourNote copy={copy} index={index} onSelect={setIndex} />
        </Container>
      </DialogContent>
    </Dialog>
  );
}
