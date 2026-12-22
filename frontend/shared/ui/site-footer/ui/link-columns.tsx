import Link from "next/link";
import { localePath, type Locale } from "@evinvest/i18n";

import { translate } from "@/shared/config/i18n";
import { FOOTER_COLUMNS } from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";

export function LinkColumns({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:col-span-8 lg:grid-cols-4 lg:gap-x-(--layout-gap)">
      {FOOTER_COLUMNS.filter(column => column.links.length > 0).map(column => (
        <div key={column.id} className="flex flex-col gap-3">
          <h2 className="type-label text-ink-soft">{column.heading(t)}</h2>
          {/* 25px hit areas 8px apart keep the mockup's 33px line step. */}
          <ul className="flex flex-col gap-2">
            {column.links.map(link => (
              <li key={link.path}>
                <Link
                  href={localePath(locale, link.path)}
                  className={cn(
                    "inline-block py-0.5 type-nav text-ink-mid hover:text-ink",
                    FOCUS_RING
                  )}
                >
                  {link.label(t)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
