import { Container } from "@evinvest/uikit";

// Streamed fallback while the board's server-side fetch resolves, so a slow
// backend never leaves the previous route frozen.
export default function Loading() {
  return (
    <div className="pt-12 pb-16 lg:py-30" aria-hidden>
      <Container className="flex flex-col gap-5 lg:gap-8">
        <div className="h-14 w-1/2 lg:h-30 bg-border motion-safe:animate-pulse" />
        <div className="h-6 w-full max-w-180 bg-border motion-safe:animate-pulse" />
        <div className="h-11 w-40 bg-border motion-safe:animate-pulse" />
        <div className="mt-8 flex flex-col gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-border motion-safe:animate-pulse" />
          ))}
        </div>
      </Container>
    </div>
  );
}
