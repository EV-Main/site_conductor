import Image from "next/image";

import { coverStill, type Publication } from "@/entities/publication";

/**
 * The card that hovering a row opens. Desktop with a pointer or the keyboard
 * only, and hidden from screen readers: the row already names the report.
 */
export function ResearchPreview({
  publication,
  facts,
}: {
  publication: Publication;
  facts: string;
}) {
  const cover = coverStill(publication);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-full right-0 hidden w-100 border border-border bg-background lg:group-hover:block lg:group-has-focus-visible:block"
    >
      {cover ? (
        <div className="relative h-36">
          <Image
            src={cover.url}
            alt=""
            fill
            sizes="25rem"
            className="object-contain"
          />
        </div>
      ) : (
        <Exhibit seed={publication.slug} />
      )}
      <div className="flex flex-col gap-2.5 px-5 pt-4 pb-5 type-caption">
        <p className="line-clamp-3 text-ink-mid">{publication.dek}</p>
        <p className="text-ink-soft">{facts}</p>
      </div>
    </div>
  );
}

/** Decoration for a report with no cover: the same slug draws the same line. */
function Exhibit({ seed }: { seed: string }) {
  const start = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const walk = Array.from({ length: 23 }).reduce<{
    state: number;
    ys: number[];
  }>(
    ({ state, ys }) => {
      const next = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const y = (ys.at(-1) ?? 100) + (next / 2 ** 32 - 0.6) * 24;
      return { state: next, ys: [...ys, Math.min(125, Math.max(20, y))] };
    },
    { state: start, ys: [100] }
  );
  const points = walk.ys.map((y, i) => `${16 + i * 16},${y.toFixed(1)}`);
  return (
    <svg viewBox="0 0 400 140" className="block w-full">
      <path d="M0 35H400M0 70H400M0 105H400" className="stroke-border" />
      <polyline points={points.join(" ")} fill="none" className="stroke-ink" />
    </svg>
  );
}
