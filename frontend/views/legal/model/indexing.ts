import type { LegalStatus } from "./document";
import { privacyStatus } from "./privacy.en";
import { riskStatus } from "./risk.en";
import { termsStatus } from "./terms.en";

const STATUS: Record<string, LegalStatus> = {
  "/terms": termsStatus,
  "/privacy": privacyStatus,
  "/risk": riskStatus,
};

export const isDraftLegalPath = (path: string) => STATUS[path] === "draft";
