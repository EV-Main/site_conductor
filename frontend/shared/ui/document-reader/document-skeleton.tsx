const LINES = ["w-full", "w-11/12", "w-full", "w-3/4"];

/**
 * Holds the reading column while the document streams in, and is taller than the
 * window, so that the footer stays below the fold.
 */
export function DocumentSkeleton() {
  return (
    <div
      aria-hidden
      className="document-column skeleton flex min-h-svh flex-col gap-12"
    >
      {[0, 1, 2].map(block => (
        <div key={block} className="flex flex-col gap-4">
          <div className="mb-2 h-7 w-2/5 bg-ink/10" />
          {LINES.map((width, i) => (
            <div key={i} className={`h-3.5 bg-ink/7 ${width}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
