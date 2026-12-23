"use client";

import type { RefObject } from "react";
import { Search } from "lucide-react";
import { useT } from "@evinvest/i18n/react";
import { Kbd, KbdCaption } from "./kbd";
import { RESULT_COUNT_ID } from "./result-count";

export const SEARCH_INPUT_ID = "publication-search-input";

export interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  /** id of the `<ResultCount>` node — announced via `aria-describedby`. */
  describedBy?: string;
  /**
   * id of the caller-rendered result row at `selectedIndex`. `aria-activedescendant`
   * has to sit on the focusable element, so the caller hands it down here.
   */
  activeDescendantId?: string;
  /** id of the caller-rendered results list, for `aria-controls`. */
  controlsId?: string;
  id?: string;
  label?: string;
}

/** The bordered search field: glyph, input, and the right-aligned key hints. */
export function SearchField({
  value,
  onChange,
  inputRef,
  describedBy = RESULT_COUNT_ID,
  activeDescendantId,
  controlsId,
  id = SEARCH_INPUT_ID,
  label,
}: SearchFieldProps) {
  const t = useT();
  return (
    <div className="flex items-center gap-3 border border-ink/18 bg-background/60 px-4 transition-colors focus-within:border-primary-ink focus-within:ring-1 focus-within:ring-primary-ink hover:not-focus-within:border-ink-soft">
      <Search
        aria-hidden
        strokeWidth={1.5}
        className="size-4 shrink-0 text-primary-ink"
      />
      <label htmlFor={id} className="sr-only">
        {label ?? t("publications.search.label", "Search publications")}
      </label>
      <input
        id={id}
        ref={inputRef}
        type="search"
        value={value}
        onChange={event => onChange(event.target.value)}
        placeholder={t(
          "publications.search.placeholder",
          "Search titles and full text…"
        )}
        autoComplete="off"
        spellCheck={false}
        aria-describedby={describedBy}
        aria-controls={controlsId}
        aria-activedescendant={activeDescendantId}
        // text-base on phones: under 16px iOS zooms the viewport on focus
        // (see shared/ui/control.ts). sm: keeps the 14px design.
        className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-ink outline-hidden placeholder:text-ink-soft sm:text-sm"
      />
      <div
        aria-hidden="true"
        className="hidden shrink-0 items-center gap-1.5 sm:flex"
      >
        <Kbd>S</Kbd>
        <Kbd>/</Kbd>
        <KbdCaption>
          {t("publications.search.hintFocus", "to focus")}
        </KbdCaption>
        <span className="mx-1 h-3 w-px bg-border" />
        <Kbd>?</Kbd>
        <KbdCaption>
          {t("publications.search.hintShortcuts", "shortcuts")}
        </KbdCaption>
      </div>
    </div>
  );
}
