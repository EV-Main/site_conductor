"use client";

import type { ReactNode } from "react";
import { Button } from "@evinvest/uikit";
import { outlineButtonClass } from "@/shared/ui/outline-button-link";

/** The outline submit of the forms; full width below `lg`. */
export function SubmitButton({
  sending,
  children,
}: {
  sending: boolean;
  children: ReactNode;
}) {
  return (
    <Button
      type="submit"
      // Not `disabled`: that drops focus while the request runs.
      aria-disabled={sending}
      aria-busy={sending}
      onClick={event => {
        if (sending) event.preventDefault();
      }}
      className={outlineButtonClass(
        "w-full aria-disabled:pointer-events-none aria-disabled:opacity-60 lg:w-auto"
      )}
    >
      <span className="type-nav">{children}</span>
    </Button>
  );
}
