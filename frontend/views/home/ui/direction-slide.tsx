import Image from "next/image";
import type { ReactNode } from "react";

export function DirectionSlide({
  image,
  eyebrow,
  title,
  body,
  action,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  action?: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col">
      <div className="relative flex h-97 items-end p-5 lg:h-155 lg:px-12 lg:pb-42">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 88vw, 80vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-background/40" />
        <div className="relative flex flex-col gap-1 text-ink transition-opacity duration-300 group-data-[peek=true]/slide:opacity-0">
          <p className="type-label">{eyebrow}</p>
          <h3 className="type-h2 lg:type-h1">{title}</h3>
        </div>
      </div>
      <div className="relative flex flex-1 flex-col items-start gap-4 bg-secondary px-5 pt-5 pb-6 lg:-mt-20 lg:flex-none lg:w-170 lg:max-w-full lg:px-12 lg:py-10">
        <div className="flex flex-col items-start gap-4 transition-opacity duration-300 group-data-[peek=true]/slide:opacity-0">
          <p className="type-body text-ink-mid lg:type-lead">{body}</p>
          {action}
        </div>
      </div>
    </article>
  );
}
