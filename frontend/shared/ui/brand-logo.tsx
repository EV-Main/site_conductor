import { cn } from "@/shared/lib/utils";

/** The wordmark's own name, not `SITE.name`: an accessible name has to match the visible letters. */
const BRAND_WORDMARK = "Expected Value Investment";

// The sizes are the ones at which Source Serif 4 Light reaches the mockup's
// lockup widths (306, 124, 32px); no `type-*` step matches them.
const VARIANTS = {
  full: "text-xl/7 tracking-[-0.006em] lg:text-[1.625rem]/8.5",
  compact: "text-[1.1875rem]/5.25",
  monogram: "inline-block size-8 text-center text-[1.625rem]/8",
};

// The bar is drawn: a combining macron sits wherever the font puts it.
function MeanV() {
  return (
    <span className="relative">
      <span className="absolute inset-x-[0.1em] top-[0.06em] h-[0.05em] bg-current" />
      V
    </span>
  );
}

const LETTERS = {
  full: (
    <>
      Expected <MeanV />
      alue Investment
    </>
  ),
  compact: (
    <>
      E<MeanV /> Investment
    </>
  ),
  monogram: <MeanV />,
};

/** Figma "Logo / Mean bar", set as text. Needs the redesign's font class above it. */
export function BrandLogo({
  variant,
  className,
}: {
  variant: keyof typeof VARIANTS;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={BRAND_WORDMARK}
      translate="no"
      className={cn(
        "font-(family-name:--brand-font-display) font-light whitespace-nowrap",
        VARIANTS[variant],
        className
      )}
    >
      {LETTERS[variant]}
    </span>
  );
}
