import { ASSETS } from "@/shared/config/assets";
import { cn } from "@/shared/lib/utils";

// A mask, not an <img>: the partner files are drawn in black, and the page
// needs them in ink.
function Mark({ src, className }: { src: string; className: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block bg-ink mask-contain mask-center mask-no-repeat",
        className
      )}
      style={{ maskImage: `url(${src})` }}
    />
  );
}

export type Partner = "turnkey" | "didit" | "google" | "tigerbeetle" | "github";

export function PartnerLogo({ name }: { name: Partner }) {
  const word =
    "flex items-center gap-2 type-lead font-medium whitespace-nowrap text-ink";
  switch (name) {
    case "turnkey":
      return (
        <span role="img" aria-label="Turnkey" className="block">
          <Mark src={ASSETS.logo_turnkey} className="h-6.5 w-24.5" />
        </span>
      );
    case "google":
      return (
        <span className={word}>
          <Mark src={ASSETS.logo_google} className="size-5" />
          Google
        </span>
      );
    case "github":
      return (
        <span className={word}>
          <Mark src={ASSETS.logo_github} className="size-5" />
          GitHub
        </span>
      );
    case "didit":
      return <span className={word}>didit</span>;
    case "tigerbeetle":
      return <span className={word}>TigerBeetle</span>;
  }
}
