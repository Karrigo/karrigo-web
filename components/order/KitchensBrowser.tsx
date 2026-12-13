"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Icon, ShieldIcon } from "@/components/site/icons";
import { Screen } from "@/components/ui/Screen";
import { setDelivery } from "@/lib/order/store";
import type { ShopKitchen, Side } from "@/lib/shop/types";
import { cn } from "@/lib/cn";
import { CategoryChips } from "./CategoryChips";
import { ShopKitchenCard } from "./ShopKitchenCard";

/** Spelled out so Tailwind sees each class name. */
const stagger = ["rise-1", "rise-2", "rise-3", "rise-4", "rise-5", "rise-6"];

/** The homepage's address form lands here with ?address=. Keep it as the
 *  landmark so checkout and the header already know where the food goes. */
function AddressFromQuery() {
  const address = useSearchParams().get("address")?.trim();
  useEffect(() => {
    if (address) setDelivery({ landmark: address });
  }, [address]);
  return null;
}

const SORTS = {
  open: { label: "Open first", compare: () => 0 },
  fee: { label: "Lowest delivery fee", compare: (a: ShopKitchen, b: ShopKitchen) => a.deliveryFromKobo - b.deliveryFromKobo },
  rating: { label: "Top rated", compare: (a: ShopKitchen, b: ShopKitchen) => b.rating - a.rating },
};
type Sort = keyof typeof SORTS;

/**
 * Search and filter chips over the kitchen grid. Search matches kitchen
 * names, cuisines and areas. (Dish search will follow once the backend has a
 * search endpoint — the list does not carry menus.)
 */
export function KitchensBrowser({
  kitchens,
  firstName,
  side = "FOOD",
  categories = null,
  categoryId,
  loadFailed = false,
}: {
  kitchens: ShopKitchen[];
  firstName: string | null;
  /** Active categories for this side; null when they could not be loaded, which hides the chips. */
  categories?: { id: string; name: string }[] | null;
  /** The category the list was fetched for, if any. */
  categoryId?: string;
  /** The filtered list could not be fetched, so an empty list means nothing. */
  loadFailed?: boolean;
  side?: Side;
}) {
  const stores = side === "GROCERY";
  const noun = stores ? "store" : "kitchen";
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("open");

  const categoryName = categories?.find((c) => c.id === categoryId)?.name;
  const hasCategories = Boolean(categories && categories.length > 0);
  const cuisines = ["All", ...new Set(kitchens.map((k) => k.cuisine))];
  // The list changes under a category switch; a cuisine that is gone falls back to All.
  const activeCuisine = cuisines.includes(cuisine) ? cuisine : "All";
  const q = query.trim().toLowerCase();
  const shown = kitchens
    .filter(
      (k) =>
        (activeCuisine === "All" || k.cuisine === activeCuisine) &&
        (!verifiedOnly || k.verified) &&
        (!q || [k.name, k.cuisine, k.area].join(" ").toLowerCase().includes(q)),
    )
    // Open places stay above closed ones whatever the sort; the list arrives
    // in that order, and the sort is stable.
    .sort((a, b) => Number(b.open) - Number(a.open) || SORTS[sort].compare(a, b));
  const openCount = shown.filter((k) => k.open).length;

  const chip = (active: boolean) =>
    cn(
      "rounded-pill text-nav-link shrink-0 px-lg py-sm font-bold transition-colors duration-(--duration-fast)",
      active ? "bg-text text-bg" : "bg-bg text-text hover:bg-surface-raised",
    );

  return (
    <div className="max-w-page mx-auto">
      <Suspense fallback={null}>
        <AddressFromQuery />
      </Suspense>

      <Screen mode="dark" className="rounded-panel-md p-xxl md:p-pad-card gap-xl flex flex-wrap items-end justify-between">
        <div className="gap-md flex flex-col">
          <span className="text-site-label text-text/66">{firstName ? `Hi ${firstName}` : "Makurdi"}</span>
          <h1 className="text-section-small md:text-section text-cream">What&rsquo;s near you</h1>
        </div>
        <nav aria-label="Food or groceries" className="bg-text/8 border-text/12 rounded-pill p-xs inline-flex border">
          {[
            { href: "/kitchens", label: "Food", current: !stores },
            { href: "/stores", label: "Groceries", current: stores },
          ].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={tab.current ? "page" : undefined}
              className={cn("rounded-pill text-site-button px-xxl py-md", tab.current ? "bg-accent text-on-accent" : "text-text/75")}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </Screen>

      <div className="gap-md mt-xl flex flex-wrap items-center justify-between">
        <label className="bg-bg rounded-pill gap-sm px-xl flex max-w-[460px] flex-[1_1_280px] items-center">
          <Icon name="search" className="text-text-secondary" />
          <span className="sr-only">Search {noun}s</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search a ${noun} or area`}
            className="text-site-body placeholder:text-text-secondary py-md min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
        <div className="gap-md text-site-label text-text-secondary flex flex-wrap items-center font-semibold">
          <span role="status">
            {shown.length} {noun}
            {shown.length === 1 ? "" : "s"}
          </span>
          <label className="gap-sm flex items-center">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-bg text-text rounded-pill px-md py-sm font-bold"
            >
              {Object.entries(SORTS).map(([id, s]) => (
                <option key={id} value={id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {hasCategories && (
        <CategoryChips
          categories={categories!}
          selectedId={categoryId}
          label={stores ? "Filter by product category" : "Filter by dish category"}
        />
      )}

      <div className="gap-sm mt-md flex flex-wrap" role="group" aria-label="More filters">
        {!hasCategories &&
          cuisines.length > 2 &&
          cuisines.map((c) => (
            <button key={c} type="button" aria-pressed={activeCuisine === c} onClick={() => setCuisine(c)} className={chip(activeCuisine === c)}>
              {c}
            </button>
          ))}
        <button type="button" aria-pressed={verifiedOnly} onClick={() => setVerifiedOnly((v) => !v)} className={cn(chip(verifiedOnly), "gap-xs inline-flex items-center")}>
          <ShieldIcon className="size-[16px]" />
          Verified only
        </button>
      </div>

      <div className="mt-xl">
        {loadFailed ? (
          <p role="alert" className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl text-center font-semibold">
            We couldn&rsquo;t load {categoryName ? `${categoryName} ` : ""}{noun}s just now. Refresh to try again, or pick All.
          </p>
        ) : shown.length === 0 ? (
          <p className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl text-center font-semibold">
            {kitchens.length === 0 && categoryName
              ? `No ${noun}s have ${categoryName} right now. Pick All to see every ${noun}.`
              : kitchens.length === 0
                ? `No ${noun}s are taking orders yet. Check back soon.`
                : q
                  ? `No ${noun} matches “${query.trim()}”.`
                  : verifiedOnly
                    ? `No Verified ${noun}s here yet. Turn off “Verified only” to see them all.`
                    : `No ${activeCuisine.toLowerCase()} ${noun}s right now.`}
          </p>
        ) : (
          <>
            {openCount === 0 && (
              <p className="bg-bg rounded-panel-sm text-site-body p-xl mb-lg font-semibold">
                No {noun}s are open right now. We&rsquo;ll show them as open as soon as they are.
              </p>
            )}
            <div className="gap-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {shown.map((kitchen, i) => (
                <div key={kitchen.id} className={cn("rise", stagger[i])}>
                  <ShopKitchenCard kitchen={kitchen} side={side} priority={i < 4} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
