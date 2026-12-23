import type { ReactNode } from "react";

/**
 * A single key chip. Server Component — shared by the field hints and the
 * shortcuts dialog so the two never drift apart.
 */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="border border-border bg-ink/8 px-1.5 type-caption text-ink-mid">
      {children}
    </kbd>
  );
}

/** The quiet caption that follows a group of chips. */
export function KbdCaption({ children }: { children: ReactNode }) {
  return (
    <span className="type-caption text-ink-soft">
      {children}
    </span>
  );
}
