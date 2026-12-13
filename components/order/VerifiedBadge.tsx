import { ShieldIcon } from "@/components/site/icons";
import { cn } from "@/lib/cn";
import { verifiedLabel } from "@/lib/shop/verified";
import type { Vendor } from "@/lib/shop/types";

/** The seal on a kitchen or store Karrigo has verified: the lime shield beside
 *  a name, or a pill with the word on a photo. The label names what is
 *  verified; `compact` is the shield alone. */
export function VerifiedBadge({
  vendor,
  compact = false,
  className,
}: {
  vendor: Vendor;
  compact?: boolean;
  className?: string;
}) {
  const label = verifiedLabel(vendor);
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      data-theme={compact ? undefined : "dark"}
      className={cn(
        "inline-flex shrink-0 items-center gap-xs",
        !compact && "bg-bg text-accent-text rounded-pill text-site-chip py-xs pr-md pl-sm font-bold",
        className,
      )}
    >
      <ShieldIcon />
      {compact ? null : <span aria-hidden>Verified</span>}
    </span>
  );
}
