import Link from "next/link";
import type { Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { FOOTER_COLUMNS, resolveNav } from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";

export function LinkColumns({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const columns = FOOTER_COLUMNS.map(column => ({
    id: column.id,
    heading: column.heading(t),
    links: resolveNav(column.links, locale, t),
  })).filter(column => column.links.length > 0);
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:gap-x-8 xl:gap-x-18">
      {columns.map(column => (
        <div key={column.id} className="flex flex-col lg:gap-3">
          <h2 className="type-label text-ink-soft">{column.heading}</h2>
          {/* 44px hit areas below lg; from lg the mockup's 33px line step. */}
          <ul className="flex flex-col lg:gap-2">
            {column.links.map(link => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    // Half of a 320px screen is narrower than some legal terms.
                    "inline-block min-w-11 py-3 type-nav wrap-break-word hyphens-auto text-ink-mid hover:text-ink active:text-ink-soft lg:py-0.5",
                    FOCUS_RING
                  )}
                >
                  <span className="link-line">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
