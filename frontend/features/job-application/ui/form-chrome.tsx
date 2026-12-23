"use client";

import Link from "next/link";
import { localePath } from "@evinvest/i18n";
import { useLocale, useT } from "@evinvest/i18n/react";
import { FOCUS_RING } from "@/shared/ui/focus";
import { SubmitButton } from "@/shared/ui/submit-button";

/** Submit button + what the application is used for. */
export function FormFooter({ sending }: { sending: boolean }) {
  const t = useT();
  const locale = useLocale();
  return (
    <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:gap-8">
      <SubmitButton sending={sending}>
        {sending
          ? t("form.sending", "Sending…")
          : t("apply.form.submit", "Send application")}
      </SubmitButton>
      <p className="type-caption text-ink-soft">
        {t("apply.form.privacy", "Used only to assess this application.")}{" "}
        <Link
          href={localePath(locale, "/privacy")}
          className={`inline-flex min-h-11 items-center underline hover:text-ink active:text-ink-mid lg:min-h-0 ${FOCUS_RING}`}
        >
          {t("apply.form.privacyLink", "See Privacy.")}
        </Link>
      </p>
    </div>
  );
}
