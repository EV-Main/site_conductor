import { Container } from "@evinvest/uikit";

import { PartnerLogo, type Partner } from "./partner-logo";

const STACK: Partner[] = [
  "turnkey",
  "didit",
  "google",
  "tigerbeetle",
  "github",
];
// One copy is narrower than a desktop screen; the loop shifts by one copy, so
// the others have to cover the rest of the width.
const COPIES = [0, 1, 2, 3];

export function LogoStrip({ caption }: { caption: string }) {
  return (
    <Container className="flex flex-col gap-3 lg:gap-4">
      <p className="type-label text-ink-soft">{caption}</p>
      <div className="border-y border-border py-5 lg:py-7">
        <div className="home-marquee-mask overflow-hidden">
          <div className="home-marquee flex w-max">
            {COPIES.map(copy => (
              <ul
                key={copy}
                aria-hidden={copy > 0}
                className="flex shrink-0 items-center gap-10 pr-10 lg:gap-18 lg:pr-18"
              >
                {STACK.map(name => (
                  <li key={name}>
                    <PartnerLogo name={name} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
