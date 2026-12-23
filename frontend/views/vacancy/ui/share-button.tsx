"use client";

import { useState } from "react";
import { Button } from "@evinvest/uikit";
import { useT } from "@evinvest/i18n/react";
import { outlineButtonClass } from "@/shared/ui/outline-button-link";

export function ShareButton() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // clipboard unavailable — no-op
        }
      }}
      className={outlineButtonClass()}
    >
      <span className="type-nav" aria-live="polite">
        {copied
          ? t("vacancy.shareCopied", "Copied")
          : t("vacancy.share", "Share role")}
      </span>
    </Button>
  );
}
