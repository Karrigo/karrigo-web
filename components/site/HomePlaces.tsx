import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { cache } from "react";

import { ShopKitchenCard } from "@/components/order/ShopKitchenCard";
import { VerifiedBadge } from "@/components/order/VerifiedBadge";
import { cn } from "@/lib/cn";
import { listKitchens } from "@/lib/shop/catalog";
import { placeHref } from "@/lib/shop/paths";
import { statusLabel } from "@/lib/shop/status";
import type { ShopKitchen, Side } from "@/lib/shop/types";
import { Eyebrow } from "./Eyebrow";
import { Icon } from "./icons";

/** The live list, once per request; null when it could not be loaded, so a
 *  failure never reads as "nothing here". */
const load = cache(async (side: Side): Promise<ShopKitchen[] | null> => {
  await connection();
  try {
    return await listKitchens(side);
  } catch {
    return null;
  }
});

function Note({ children }: { children: React.ReactNode }) {
  return <p className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl font-semibold">{children}</p>;
}

/** Placeholder cards while the lists load. */
export function PlacesSkeleton() {
  return (
    <div role="status" aria-label="Loading kitchens" className="gap-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="bg-bg rounded-panel-sm h-[320px] animate-pulse" />
      ))}
    </div>
  );
}

const TONES = [
  "bg-accent text-on-accent",
  "bg-text text-bg",
  "bg-accent-warm text-on-accent",
  "bg-cream text-on-accent",
];

/** Karrigo Picks: Verified kitchens in a sideways row. */
export async function KarrigoPicks() {
  const kitchens = await load("FOOD");
  if (kitchens === null) return <Note>We couldn&rsquo;t load kitchens just now. Refresh to try again.</Note>;
  const picks = kitchens.filter((k) => k.verified).slice(0, 8);
  if (picks.length === 0) return <Note>No kitchen has the Verified badge yet. The first ones will show here.</Note>;

  return (
    <ul className="no-scrollbar gap-lg pb-xs flex snap-x overflow-x-auto">
      {picks.map((k, i) => (
        <li key={k.id} className={cn("w-[min(380px,85%)] shrink-0 snap-start", !k.open && "opacity-60")}>
          <Link href={placeHref(k.slug)} className={cn("rounded-panel-sm p-sm flex h-full flex-col", TONES[i % TONES.length])}>
            <div className="bg-tint-warm rounded-panel-xs relative grid h-[230px] place-items-center overflow-hidden">
              {k.imageUrl ? (
                <Image src={k.imageUrl} alt="" fill sizes="380px" className="object-cover" />
              ) : (
                <span aria-hidden className="text-[64px]">{k.emoji ?? "🍲"}</span>
              )}
              <VerifiedBadge vendor={k.vendor} className="top-md left-md absolute" />
            </div>
            <div className="gap-xs p-md flex flex-col">
              <span className="text-site-label font-bold opacity-75">{k.cuisine}</span>
              <span className="text-stat">{k.name}</span>
              <span className="text-site-label font-semibold opacity-75">
                {k.area} · {statusLabel(k)}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function Group({ side, title, empty }: { side: Side; title: string; empty: string }) {
  const all = await load(side);
  const open = all?.filter((p) => p.open).slice(0, 4) ?? [];

  return (
    <div className="gap-md flex flex-col">
      <h3 className="text-site-question">{title}</h3>
      {all === null ? (
        <Note>We couldn&rsquo;t load {title.toLowerCase()} just now. Refresh to try again.</Note>
      ) : open.length === 0 ? (
        <Note>{empty}</Note>
      ) : (
        <div className="gap-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {open.map((place) => (
            <ShopKitchenCard key={place.id} kitchen={place} side={side} />
          ))}
        </div>
      )}
    </div>
  );
}

export function OpenNearYou() {
  return (
    <div className="gap-xl flex flex-col">
      <div className="gap-lg flex flex-wrap items-end justify-between">
        <div>
          <Eyebrow>Open right now</Eyebrow>
          <h2 className="text-section-small md:text-section mt-md">Open near you</h2>
        </div>
        <Link href="/kitchens" className="text-accent-text text-site-button gap-xs inline-flex items-center">
          See everything near me <Icon name="arrow" />
        </Link>
      </div>
      <Group side="FOOD" title="Kitchens" empty="No kitchens are open right now. They show here as soon as they open." />
      <Group side="GROCERY" title="Stores" empty="No stores are open right now. They show here as soon as they open." />
    </div>
  );
}
