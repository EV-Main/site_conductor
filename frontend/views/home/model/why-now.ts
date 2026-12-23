export type WhyNowFigure = {
  id: "fdi" | "arrivals" | "approvals";
  value: string | null;
};

// The owner supplies the values from the Vietnam Coastal Macro Report 2026.
// Until then they stay null and nothing is shown: an invented or placeholder
// figure must not reach investors.
export const WHY_NOW: readonly WhyNowFigure[] = [
  { id: "fdi", value: null },
  { id: "arrivals", value: null },
  { id: "approvals", value: null },
];
