"use client";

import { useT } from "@evinvest/i18n/react";
import { LIMITS } from "@/shared/lib/validation";
import { TextField } from "@/shared/ui/text-field";

interface RoleBlockProps {
  title: string;
  requirements: string[];
  screeningQuestion: string;
  checked: Set<string>;
  onToggle: (requirement: string) => void;
  screeningValue: string;
  onScreeningChange: (value: string) => void;
  screeningError?: string;
}

/**
 * The injectable role section — rendered only when the form is opened from a
 * specific vacancy. Mirrors the email's "what you confirmed" block: the role's
 * requirements as checkboxes plus a role-specific screening prompt.
 */
export function RoleBlock({
  title,
  requirements,
  screeningQuestion,
  checked,
  onToggle,
  screeningValue,
  onScreeningChange,
  screeningError,
}: RoleBlockProps) {
  const t = useT();
  return (
    <div className="border-y border-border py-5">
      <p className="mb-3 type-label text-ink-soft">
        {t("apply.role.eyebrow", "For this role · {title}", { title })}
      </p>
      {requirements.length > 0 && (
        <>
          <p className="mb-1 type-body text-ink-mid">
            {t("apply.role.which", "Which of these describe you?")}
          </p>
          <div className="mb-4">
            {requirements.map(requirement => (
              <label
                key={requirement}
                className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 type-body text-ink"
              >
                <input
                  type="checkbox"
                  checked={checked.has(requirement)}
                  onChange={() => onToggle(requirement)}
                  className="mt-1 size-4 shrink-0 accent-primary"
                />
                <span>{requirement}</span>
              </label>
            ))}
          </div>
        </>
      )}
      <TextField
        variant="underline"
        label={screeningQuestion}
        rows={3}
        value={screeningValue}
        onChange={onScreeningChange}
        error={screeningError}
        maxLength={LIMITS.screeningAnswer}
        placeholder={t("apply.role.screeningPlaceholder", "A few lines…")}
      />
    </div>
  );
}
