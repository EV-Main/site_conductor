import Image from "next/image";

import { ASSETS } from "@/shared/config/assets";
import { CABINET_ADDRESS } from "@/shared/config/site";
import { Unveil } from "@/shared/ui/motion";

/**
 * The cabinet home in a window. Each source is cropped in a gap between its
 * cards, so no card is cut. The desktop crop starts right of the sidebar
 * (17.3% of the width) and ends above "Recent activity" (77.5% of the height).
 * The phone crop ends under the chart (57.9%).
 */
export function ShowcaseScreen({
  alt,
  caption,
}: {
  alt: string;
  caption: string;
}) {
  return (
    <figure>
      <div className="border border-border bg-background">
        <p
          translate="no"
          className="border-b border-border px-4 py-2.5 text-center type-caption text-ink-soft"
        >
          {CABINET_ADDRESS}
        </p>
        <div className="overflow-hidden">
          <Unveil>
            <div className="relative aspect-[780/977] overflow-hidden sm:hidden">
              <Image
                src={ASSETS.cabinet_home_mobile}
                alt={alt}
                width={780}
                height={1688}
                sizes="100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="relative hidden aspect-[2382/1395] overflow-hidden sm:block">
              <Image
                src={ASSETS.cabinet_home_desktop}
                alt={alt}
                width={2880}
                height={1800}
                sizes="(min-width: 90rem) 58rem, (min-width: 80rem) 50rem, 118vw"
                className="absolute top-0 right-0 h-auto w-[120.9%] max-w-none"
              />
            </div>
          </Unveil>
        </div>
      </div>
      <figcaption className="pt-3 type-caption text-ink-soft">
        {caption}
      </figcaption>
    </figure>
  );
}
