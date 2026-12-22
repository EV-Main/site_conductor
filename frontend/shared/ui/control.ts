// Shared form-control class, used by both the application and contact forms.
//
// `text-base sm:text-sm`: iOS Safari auto-zooms the viewport when a focused
// control's text is under 16px, and the old fix for that was a viewport-wide
// `maximum-scale=1` — which also took pinch-zoom away from every reader and
// failed the Lighthouse a11y audit. 16px on phones removes the cause instead;
// from `sm` up (where the behaviour doesn't exist) the text is 14px.
export const INPUT_CLASS =
  "w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-soft transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring";
