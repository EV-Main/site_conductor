"use client";

import { useEffect, useRef } from "react";
import { useT } from "@evinvest/i18n/react";
import type { Translate } from "@evinvest/i18n";
import { FOCUS_RING } from "@/shared/ui/focus";
import { cn } from "@/shared/lib/utils";
import { Kbd } from "./kbd";

const TITLE_ID = "publication-search-shortcuts-title";

// The key caps are literal keyboard legends, not prose — they do not translate.
const bindings = (t: Translate) => [
  {
    keys: ["S", "/"],
    description: t("publications.shortcut.focus", "Focus the search field"),
  },
  {
    keys: ["↑", "↓"],
    description: t("publications.shortcut.move", "Move through the results"),
  },
  {
    keys: ["Enter"],
    description: t("publications.shortcut.open", "Open the selected result"),
  },
  {
    keys: ["Esc"],
    description: t(
      "publications.shortcut.clear",
      "Clear the search and unfocus"
    ),
  },
  {
    keys: ["?"],
    description: t("publications.shortcut.toggle", "Toggle this dialog"),
  },
];

export interface ShortcutsDialogProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Keyboard help, on the native `<dialog>` so the browser owns modality, focus
 * containment and the Escape gesture. Also dismissible by backdrop click.
 */
export function ShortcutsDialog({ open, onClose }: ShortcutsDialogProps) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      onClose={onClose}
      onClick={event => {
        if (event.target === ref.current) onClose();
      }}
      className="native-dialog m-auto w-[min(28rem,calc(100vw-2rem))] border border-border bg-card p-0 text-ink backdrop:bg-background/70"
    >
      <div className="p-6">
        <h2
          id={TITLE_ID}
          className="type-label text-ink-soft"
        >
          {t("publications.shortcuts.title", "Keyboard shortcuts")}
        </h2>
        <dl className="mt-4 space-y-3">
          {bindings(t).map(binding => (
            <div
              key={binding.description}
              className="flex items-center justify-between gap-4"
            >
              <dt className="flex shrink-0 items-center gap-1.5">
                {binding.keys.map(key => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </dt>
              <dd className="text-right type-body text-ink-mid">
                {binding.description}
              </dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={onClose}
          className={cn(
            "mt-6 min-h-11 w-full border border-border px-4 text-ink-mid hover:border-ink-soft hover:text-ink active:bg-hover",
            FOCUS_RING
          )}
        >
          <span className="type-nav">
            {t("publications.shortcuts.close", "Close")}
          </span>
        </button>
      </div>
    </dialog>
  );
}
