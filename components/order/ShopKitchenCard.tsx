"use client";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { formatOrderCount } from "@/lib/format-order-count";
import { formatKobo } from "@/lib/money";
import { placeHref } from "@/lib/shop/paths";
import { statusLabel } from "@/lib/shop/status";
import type { ShopKitchen, Side } from "@/lib/shop/types";

import { VerifiedBadge } from "./VerifiedBadge";

/** A kitchen or store in a grid. A closed one stays visible, faded and
 *  labelled, because "where did Terkimbi's go?" is worse than "closed". */
export function ShopKitchenCard({
  kitchen,
  side = "FOOD",
  priority = false,
}: {
  kitchen: ShopKitchen;
  side?: Side;
  priority?: boolean;
}) {
  const shut = !kitchen.open;
  const ordersText = formatOrderCount(kitchen.completedOrdersCount);
  const grocery = side === "GROCERY";

  return (
    <Link
      href={placeHref(kitchen.slug, side, kitchen.vendor)}
      className={cn(
        "bg-bg rounded-panel-sm p-sm group flex h-full flex-col transition-[transform,box-shadow] duration-(--duration-normal)",
        shut ? "opacity-60" : "hover:-translate-y-1 hover:shadow-card",
      )}
    >
      <div
        className={cn(
          "rounded-panel-xs relative grid h-[200px] place-items-center overflow-hidden",
          grocery ? "bg-tint-cool" : "bg-tint-warm",
        )}
      >
        {kitchen.imageUrl ? (
          <Image
            src={kitchen.imageUrl}
            alt={`${kitchen.cuisine} from ${kitchen.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 340px"
            priority={priority}
            className={cn(
              "object-cover transition-transform duration-(--duration-slow)",
              !shut && "group-hover:scale-[1.03]",
            )}
          />
        ) : (
          <span aria-hidden className="text-[64px]">
            {kitchen.emoji ?? (grocery ? "🛒" : "🍲")}
          </span>
        )}
        <span
          data-theme={shut ? "light" : "dark"}
          className="bg-bg text-text rounded-pill text-site-chip top-md left-md gap-xs absolute inline-flex items-center px-md py-xs font-bold"
        >
          {!shut && <span aria-hidden className="bg-accent size-[7px] rounded-full" />}
          {statusLabel(kitchen)}
        </span>
      </div>

      <div className="gap-sm px-sm pt-md pb-sm flex flex-col">
        <div className="gap-xs flex items-center">
          <span className="text-site-title min-w-0 truncate font-extrabold">{kitchen.name}</span>
          {kitchen.verified ? <VerifiedBadge vendor={kitchen.vendor} compact /> : null}
        </div>
        <div className="text-site-label text-text-secondary">
          {kitchen.cuisine} · {kitchen.area}
          {ordersText ? ` · ${ordersText}` : ""}
        </div>
        {shut && kitchen.notice ? <div className="text-site-label font-semibold">{kitchen.notice}</div> : null}
        <div className="gap-xs text-site-chip flex flex-wrap">
          {kitchen.ratingsCount > 0 && (
            <span className="bg-surface-raised rounded-pill px-md py-xs">
              ★ {kitchen.rating.toFixed(1)} ({kitchen.ratingsCount})
            </span>
          )}
          <span className="bg-surface-raised rounded-pill px-md py-xs">
            Delivery from {formatKobo(kitchen.deliveryFromKobo)}
          </span>
          {grocery && kitchen.minOrderKobo ? (
            <span className="bg-surface-raised rounded-pill px-md py-xs">Min {formatKobo(kitchen.minOrderKobo)}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
