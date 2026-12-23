"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  Container,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@evinvest/uikit";

import type { NavItem } from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";
import { NavLinks } from "./nav-links";

const BUTTON = cn(
  "min-h-11 min-w-11 cursor-pointer py-3 pl-3 text-right type-nav text-ink hover:text-ink-mid active:text-ink-soft",
  FOCUS_RING
);

// Turns the uikit's centred card into a full screen that only fades, and not
// even that under reduced motion. The links rise in after it (`menu-rise`).
const SHEET =
  "top-0 left-0 flex h-dvh max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto overscroll-contain rounded-none border-0 p-0 sm:max-w-none ease-(--ev-ease-out) data-[state=closed]:duration-200 data-[state=closed]:zoom-out-100 data-[state=open]:duration-300 data-[state=open]:zoom-in-100 motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

export type MobileMenuProps = {
  brand: ReactNode;
  primary: NavItem[];
  secondary: NavItem[];
  labels: { open: string; close: string; dialog: string };
};

function Menu({
  brand,
  primary,
  secondary,
  labels,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger type="button" aria-haspopup="dialog" className={BUTTON}>
        {labels.open}
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        aria-label={labels.dialog}
        // A portal renders outside the shell's scope.
        data-redesign
        data-site-menu
        className={SHEET}
      >
        <Container className="flex h-16 shrink-0 items-center justify-between">
          {/* The logo can link to the page that is already open. */}
          <div onClick={close}>{brand}</div>
          <DialogClose type="button" className={BUTTON}>
            {labels.close}
          </DialogClose>
        </Container>
        <Container className="flex flex-1 flex-col justify-between gap-10 py-8">
          <nav aria-label={labels.dialog}>
            <NavLinks
              items={primary}
              onNavigate={close}
              className="menu-rise flex flex-col gap-4"
              linkClassName={cn(
                "inline-block py-0.5 type-h1 text-ink active:text-ink-mid",
                FOCUS_RING
              )}
            />
          </nav>
          <NavLinks
            items={secondary}
            onNavigate={close}
            className="flex flex-col"
            linkClassName={cn(
              "inline-block py-3 type-nav text-ink-mid hover:text-ink active:text-ink-soft aria-[current=page]:text-ink",
              FOCUS_RING
            )}
          />
        </Container>
      </DialogContent>
    </Dialog>
  );
}

/** Keyed by path so that history navigation closes it too. */
export function MobileMenu(props: MobileMenuProps) {
  return <Menu key={usePathname()} {...props} />;
}
