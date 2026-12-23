"use client";

import Link from "next/link";
import { Button } from "@evinvest/uikit";
import { localePath } from "@evinvest/i18n";
import { useLocale, useT } from "@evinvest/i18n/react";
import { FOCUS_RING } from "@/shared/ui/focus";
import { outlineButtonClass } from "@/shared/ui/outline-button-link";

/** Submit button + what the application is used for. */
export function FormFooter({ sending }: { sending: boolean }) {
  const t = useT();
  const locale = useLocale();
  return (
    <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:gap-8">
      <Button
        type="submit"
        // Not `disabled`: that drops focus while the request runs.
        aria-disabled={sending}
        aria-busy={sending}
        onClick={event => {
          if (sending) event.preventDefault();
        }}
        className={outlineButtonClass(
          "w-full aria-disabled:opacity-60 lg:w-auto"
        )}
      >
        <span className="type-nav">
          {sending
            ? t("form.sending", "Sending…")
            : t("apply.form.submit", "Send application")}
        </span>
      </Button>
      <p className="type-caption text-ink-soft">
        {t("apply.form.privacy", "Used only to assess this application.")}{" "}
        <Link
          href={localePath(locale, "/privacy")}
          className={`inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink lg:min-h-0 ${FOCUS_RING}`}
        >
          {t("apply.form.privacyLink", "See Privacy.")}
        </Link>
      </p>
    </div>
  );
}
