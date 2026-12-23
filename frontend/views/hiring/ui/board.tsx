"use client";

import { useMemo, useState } from "react";
import { Container } from "@evinvest/uikit";
import { useLocale, useT } from "@evinvest/i18n/react";
import type { VacancyCategoryKey, VacancySummary } from "@/entities/vacancy";
import { cn } from "@/shared/lib/utils";
import { INPUT_UNDERLINE_CLASS } from "@/shared/ui/control";
import { FOCUS_RING } from "@/shared/ui/focus";
import { CategoryTabs } from "./category-tabs";
import { ROW_GRID, RoleRow } from "./role-row";

export function HiringBoard({ vacancies }: { vacancies: VacancySummary[] }) {
  const t = useT();
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<VacancyCategoryKey>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vacancies.filter(v => {
      const matchesCategory = category === "all" || v.category === category;
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [vacancies, query, category]);

  // With nothing to filter and nothing filtering, "no match" would be untrue.
  const noRoles = vacancies.length === 0 && !query.trim() && category === "all";

  return (
    <section
      id="open-roles"
      aria-labelledby="open-roles-title"
      data-surface="paper"
      className="bg-background py-(--band-py) text-ink"
    >
      <Container>
        <div className="flex flex-col gap-3 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-10">
          <h2 id="open-roles-title" className="type-h2 text-ink">
            {t("hiring.board.eyebrow", "Open roles")}
          </h2>
          <div className="flex items-end gap-6">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t(
                "hiring.board.search",
                "Search roles, teams, or locations…"
              )}
              aria-label={t("hiring.board.searchLabel", "Search roles")}
              className={cn(INPUT_UNDERLINE_CLASS, "min-w-0 flex-1 lg:w-80")}
            />
            <p className="pb-3 type-caption whitespace-nowrap text-ink-soft">
              {t(
                "hiring.board.count",
                "{count, plural, one {# role} other {# roles}}",
                { count: filtered.length }
              )}
            </p>
          </div>
        </div>

        <CategoryTabs value={category} onChange={setCategory} />

        {filtered.length > 0 ? (
          <>
            {/* Column captions only: each row link already reads in order. */}
            <div
              aria-hidden
              className={cn(
                "hidden pt-6 pb-3 type-label text-ink-soft lg:grid",
                ROW_GRID
              )}
            >
              <span className="col-span-6">
                {t("hiring.board.head.role", "Role")}
              </span>
              <span className="col-span-3">
                {t("vacancy.pill.team", "Team")}
              </span>
              <span className="col-span-2">
                {t("vacancy.pill.location", "Location")}
              </span>
            </div>
            <ul className="border-b border-border">
              {filtered.map(vacancy => (
                <li key={vacancy.slug} className="border-t border-border">
                  <RoleRow vacancy={vacancy} locale={locale} />
                </li>
              ))}
            </ul>
          </>
        ) : noRoles ? (
          <div className="flex flex-col gap-2 py-10">
            <p className="type-body text-ink">
              {t("hiring.board.none", "There are no open roles right now.")}
            </p>
            <p className="type-body text-ink-mid">
              {t(
                "hiring.board.noneHint",
                "You can still send a general application through the form below."
              )}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-2 py-10">
            <p className="type-body text-ink-mid">
              {t("hiring.board.empty", "No roles match your search.")}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className={cn(
                "min-h-11 cursor-pointer text-ink underline decoration-primary-ink hover:decoration-ink active:text-ink-mid",
                FOCUS_RING
              )}
            >
              <span className="type-nav">
                {t("hiring.board.clear", "Clear filters")}
              </span>
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
