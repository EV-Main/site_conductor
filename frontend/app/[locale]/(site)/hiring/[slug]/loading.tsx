import { Container } from "@evinvest/uikit";

// Streamed fallback while the role's server-side fetch resolves.
export default function Loading() {
  return (
    <div className="pt-8 pb-16 lg:pt-12 lg:pb-30" aria-hidden>
      <Container className="flex flex-col gap-5 lg:gap-8">
        <div className="h-11 w-40 bg-border motion-safe:animate-pulse" />
        <div className="h-4 w-52 bg-border motion-safe:animate-pulse" />
        <div className="h-12 w-1/2 bg-border motion-safe:animate-pulse" />
        <div className="h-6 w-2/3 bg-border motion-safe:animate-pulse" />
        <div className="grid grid-cols-(--layout-cols) gap-(--layout-gap)">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="col-span-2 h-16 bg-border motion-safe:animate-pulse lg:col-span-3"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
