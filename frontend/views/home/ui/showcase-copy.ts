import type { Translate } from "@evinvest/i18n";

import type { Partner } from "./partner-logo";

export type TourStep = {
  short: string;
  title: string;
  logo: Partner;
  body: string;
  whyTitle: string;
  why: string;
};

export type TourCopy = ReturnType<typeof tourCopy>;

export function tourCopy(t: Translate) {
  const steps: TourStep[] = [
    {
      short: t("home.tour.signIn.short", "Sign in"),
      title: t("home.tour.signIn.title", "Sign in."),
      logo: "google",
      body: t(
        "home.tour.signIn.body",
        "You sign in with your Google account. We never hold a password for you."
      ),
      whyTitle: t("home.tour.signIn.whyTitle", "Why Google"),
      why: t(
        "home.tour.signIn.why",
        "Account security, two-step verification and recovery stay with Google."
      ),
    },
    {
      short: t("home.tour.verify.short", "Verify identity"),
      title: t("home.tour.verify.title", "Verify identity."),
      logo: "didit",
      body: t(
        "home.tour.verify.body",
        "Before you can deposit, withdraw or subscribe, your identity is verified by Didit."
      ),
      whyTitle: t("home.tour.verify.whyTitle", "Why Didit"),
      why: t(
        "home.tour.verify.why",
        "Didit holds your identity documents. We keep the result of the check."
      ),
    },
    {
      short: t("home.tour.custody.short", "Deposit & custody"),
      title: t("home.tour.custody.title", "Deposit & custody."),
      logo: "turnkey",
      body: t(
        "home.tour.custody.body",
        "You deposit USDT to your own address. Wallet keys are managed through Turnkey rather than kept on our servers."
      ),
      whyTitle: t("home.tour.custody.whyTitle", "Why Turnkey"),
      why: t(
        "home.tour.custody.why",
        "Key management in secure enclaves, with policies on who can move funds."
      ),
    },
    {
      short: t("home.tour.ledger.short", "Balance & ledger"),
      title: t("home.tour.ledger.title", "Balance & ledger."),
      logo: "tigerbeetle",
      body: t(
        "home.tour.ledger.body",
        "Your deposits, subscriptions and redemptions are recorded in a ledger, and your balance follows from it."
      ),
      whyTitle: t("home.tour.ledger.whyTitle", "Why TigerBeetle"),
      why: t(
        "home.tour.ledger.why",
        "A database built for double-entry accounting."
      ),
    },
    {
      short: t("home.tour.subscribe.short", "Subscribe"),
      title: t("home.tour.subscribe.title", "Subscribe."),
      logo: "github",
      body: t(
        "home.tour.subscribe.body",
        "A subscription buys allocation units at the net asset value posted in the cabinet."
      ),
      whyTitle: t("home.tour.subscribe.whyTitle", "Redemptions"),
      why: t(
        "home.tour.subscribe.why",
        "Redemptions are made at NAV and are queued. No date or price is guaranteed."
      ),
    },
  ];
  return {
    steps,
    open: t("home.tour.open", "Explore the cabinet"),
    heading: t(
      "home.tour.heading",
      "Inside the cabinet — how your money moves"
    ),
    close: t("home.tour.close", "Close"),
    step: t("home.tour.step", "Step"),
    previous: t("home.tour.previous", "Previous"),
    next: t("home.tour.next", "Next"),
    screen: t("home.tour.screen", "Cabinet screen, demo data"),
    code: t("home.tour.code", "Built in the open — see the code"),
    tooling: t(
      "home.tour.tooling",
      "Internal tooling, not part of your money path: Sentry (errors), PostHog (product analytics)."
    ),
  };
}
