import type { ReactNode } from "react";
import { Check } from "lucide-react";

/** Post-submit confirmation card shared by the application/contact forms. */
export function SentPanel({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      className="flex animate-in flex-col items-center border border-border bg-card p-10 text-center duration-400 fade-in-0"
    >
      <Check aria-hidden className="mb-4 size-6 text-primary-ink" />
      <h3 className="type-h3 text-ink">{title}</h3>
      <p className="mt-2 max-w-xs type-body text-ink-mid">{children}</p>
    </div>
  );
}
