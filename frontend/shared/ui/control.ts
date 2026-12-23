// Shared form-control class, used by both the application and contact forms.
//
// `text-base sm:text-sm`: iOS Safari auto-zooms the viewport when a focused
// control's text is under 16px, and the old fix for that was a viewport-wide
// `maximum-scale=1` — which also took pinch-zoom away from every reader and
// failed the Lighthouse a11y audit. 16px on phones removes the cause instead;
// from `sm` up (where the behaviour doesn't exist) the text is 14px.
export const INPUT_CLASS =
  "w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-soft transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring";

// The hiring mockup's underline control. 16px at every width, so no iOS zoom.
// `field-line` (redesign.css) draws the accent underline that marks the focus.
export const INPUT_UNDERLINE_CLASS =
  "field-line w-full resize-y rounded-none border-b border-ink-soft bg-transparent pt-2.5 pb-3 type-body text-base text-ink outline-hidden placeholder:text-ink-soft hover:border-ink aria-invalid:border-accent-error";
