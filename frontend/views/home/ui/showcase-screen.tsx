import Image from "next/image";

import { ASSETS } from "@/shared/config/assets";

/** The closed state's crop of the cabinet home, bleeding past the right edge. */
export function ShowcaseScreen({
  alt,
  caption,
}: {
  alt: string;
  caption: string;
}) {
  return (
    <>
      <div className="relative hidden h-135 w-215 overflow-hidden lg:block">
        <div className="absolute -top-[25.9%] -left-[32.6%] aspect-8/5 w-[167.4%]">
          <Image
            src={ASSETS.cabinet_home_desktop}
            alt={alt}
            fill
            sizes="90rem"
            className="object-cover"
          />
        </div>
      </div>
      <div className="h-115 overflow-hidden lg:hidden">
        <Image
          src={ASSETS.cabinet_home_mobile}
          alt={alt}
          width={780}
          height={1688}
          sizes="(min-width: 27rem) 27rem, 100vw"
          className="-mt-11 h-auto w-full max-w-107"
        />
      </div>
      <p className="pt-3 type-caption text-ink-soft">{caption}</p>
    </>
  );
}
