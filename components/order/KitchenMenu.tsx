"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/site/icons";
import { statusLabel } from "@/lib/shop/status";
import { Screen } from "@/components/ui/Screen";
import { ButtonLink } from "@/components/ui/Button";
import { formatOrderCount } from "@/lib/format-order-count";
import { formatKobo } from "@/lib/money";
import { addDish, cartCount, removeDish, useOrderState } from "@/lib/order/store";
import { basketIssue } from "@/lib/shop/limits";
import type { ShopMenu } from "@/lib/shop/types";
import { cn } from "@/lib/cn";
import { VerifiedBadge } from "./VerifiedBadge";
import { QtyStepper } from "./QtyStepper";
import { DishRating } from "@/components/order/DishRating";

export function KitchenMenu({
  menu,
  browseOnly = false,
}: {
  menu: ShopMenu;
  /** A kitchen or store owner is signed in. They can look around, as a
   *  customer would see it, but not order. */
  browseOnly?: boolean;
}) {
  const { cart } = useOrderState();
  const [query, setQuery] = useState("");
  const grocery = menu.side === "GROCERY";
  const inThisKitchen =
    cart?.kitchenSlug === menu.slug && cart.side === menu.side && (cart.vendor ?? "kitchen") === menu.vendor;
  const closed = !menu.open;
  const ordersText = formatOrderCount(menu.completedOrdersCount);

  // The menu on this page is fresh from the server, so the sidebar is priced
  // from it directly — a dish that has since sold out is simply left out.
  const dishes = new Map(menu.sections.flatMap((s) => s.dishes).map((d) => [d.id, d]));
  const lines = inThisKitchen
    ? Object.entries(cart?.lines ?? {}).flatMap(([id, qty]) => {
        const dish = dishes.get(id);
        return dish && !dish.soldOut ? [{ dish, qty, lineKobo: dish.priceKobo * qty }] : [];
      })
    : [];
  const subtotalKobo = lines.reduce((sum, l) => sum + l.lineKobo, 0);
  const issue = basketIssue({
    side: menu.side,
    name: menu.name,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotalKobo,
    maxItems: menu.maxItems,
    minOrderKobo: menu.minOrderKobo,
  });
  const gone = inThisKitchen
    ? Object.keys(cart?.lines ?? {}).filter((id) => !dishes.get(id) || dishes.get(id)!.soldOut)
    : [];

  const q = query.trim().toLowerCase();
  const stocked = menu.sections.filter((s) => s.dishes.length > 0);
  const found = stocked
    .map((s) => ({ ...s, dishes: q ? s.dishes.filter((d) => `${d.name} ${d.description}`.toLowerCase().includes(q)) : s.dishes }))
    .filter((s) => s.dishes.length > 0);
  const pill = "bg-bg/72 text-text rounded-pill px-md py-sm";

  return (
    <div className="gap-lg max-w-page mx-auto flex flex-col">
      <Link href={grocery ? "/stores" : "/kitchens"} className="text-accent-text text-site-button self-start">
        {grocery ? "← All stores" : "← All kitchens"}
      </Link>

      <Screen mode="dark" className="rounded-panel-lg relative flex min-h-[340px] items-end overflow-hidden">
        {menu.imageUrl && (
          <Image
            src={menu.imageUrl}
            alt=""
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1364px"
            className="object-cover opacity-55"
          />
        )}
        <div className="p-xxl md:p-pad-card gap-md relative flex min-w-0 flex-col items-start">
          <div className="gap-sm text-site-chip flex flex-wrap items-center font-bold">
            {menu.verified ? <VerifiedBadge vendor={menu.vendor} /> : null}
            <span className="bg-bg text-text rounded-pill gap-xs px-md py-sm inline-flex items-center">
              {!closed && <span aria-hidden className="bg-accent size-[7px] rounded-full" />}
              {statusLabel(menu)}
            </span>
          </div>
          <h1 className="text-hero-small md:text-hero-split text-cream text-balance">{menu.name}</h1>
          <div className="gap-sm text-site-chip flex flex-wrap font-bold">
            <span className={pill}>{menu.cuisine} · {menu.area}</span>
            {menu.ratingsCount > 0 && (
              <span className={pill}>★ {menu.rating.toFixed(1)} ({menu.ratingsCount})</span>
            )}
            <span className={pill}>Delivery from {formatKobo(menu.deliveryFromKobo)}</span>
            {grocery && menu.minOrderKobo ? <span className={pill}>Min. {formatKobo(menu.minOrderKobo)}</span> : null}
            {grocery && menu.maxItems ? <span className={pill}>Up to {menu.maxItems} items</span> : null}
            {ordersText ? <span className={pill}>{ordersText}</span> : null}
          </div>
          {menu.landmarkNote && <p className="text-site-label text-text/75">{menu.landmarkNote}</p>}
        </div>
      </Screen>

      <div className="gap-xl flex flex-wrap items-start">
      <div className="gap-md flex min-w-0 flex-[999_1_520px] flex-col">
        {stocked.length > 0 && (
          <div className="gap-md flex flex-wrap items-center justify-between">
            <nav aria-label="Menu sections" className="no-scrollbar gap-sm flex max-w-full overflow-x-auto">
              {stocked.map((s) => (
                <a key={s.id} href={`#section-${s.id}`} className="bg-bg rounded-pill text-nav-link px-lg py-sm shrink-0 font-bold">
                  {s.label}
                </a>
              ))}
            </nav>
            <label className="bg-bg rounded-pill gap-sm px-lg flex flex-[0_1_280px] items-center">
              <Icon name="search" className="text-text-secondary" />
              <span className="sr-only">Search this {grocery ? "store" : "menu"}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={grocery ? "Search this store" : "Search this menu"}
                className="text-site-body placeholder:text-text-secondary py-sm min-w-0 flex-1 bg-transparent outline-none"
              />
            </label>
          </div>
        )}

        {closed && (
          <p className="bg-danger-bg text-danger-text rounded-panel-xs text-site-label px-lg py-md font-semibold">
            {menu.name} is closed right now{menu.notice ? `: ${menu.notice}` : "."} You can look, but not order yet.
          </p>
        )}
        {!closed && menu.notice && (
          <p className="bg-accent/15 text-accent-text rounded-panel-xs text-site-label px-lg py-md font-semibold">
            {menu.notice}
          </p>
        )}

        {stocked.length === 0 ? (
          <p className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl text-center font-semibold">
            {menu.name} hasn&rsquo;t put any {grocery ? "products" : "dishes"} on yet.
          </p>
        ) : found.length === 0 ? (
          <p role="status" className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl text-center font-semibold">
            Nothing at {menu.name} matches “{query.trim()}”.
          </p>
        ) : (
          found.map((section) => (
              <section key={section.id} id={`section-${section.id}`} className="gap-sm mt-md flex scroll-mt-[100px] flex-col">
                <h2 className="text-stat">{section.label}</h2>
                {section.note && <p className="text-site-label text-text-secondary mt-xs">{section.note}</p>}
                {section.dishes.map((dish) => {
                  const qty = inThisKitchen ? (cart?.lines[dish.id] ?? 0) : 0;
                  return (
                    <div
                      key={dish.id}
                      className="bg-bg rounded-header gap-lg p-lg flex items-center"
                    >
                      <div className={cn("min-w-0 flex-1", dish.soldOut && "opacity-50")}>
                        <div className="text-site-question">{dish.name}</div>
                        <DishRating avg={dish.ratingAvg} count={dish.ratingsCount} />
                        {dish.unit && <div className="text-site-label text-text-secondary mt-xs">{dish.unit}</div>}
                        {dish.categories.length > 0 && (
                          <div className="gap-xs mt-xs flex flex-wrap">
                            {dish.categories.map((name) => (
                              <span key={name} className="bg-surface-raised rounded-pill text-site-label text-text-secondary px-sm font-semibold">
                                {name}
                              </span>
                            ))}
                          </div>
                        )}
                        {dish.description && (
                          <div className="text-site-label text-text-secondary mt-xs">{dish.description}</div>
                        )}
                        <div className="text-site-body text-accent-text mt-sm font-extrabold">{formatKobo(dish.priceKobo)}</div>
                      </div>

                      {dish.imageUrl && (
                        <div className={cn("relative size-[72px] sm:size-[92px] shrink-0 overflow-hidden rounded-chip", dish.soldOut && "opacity-50")}>
                          <Image src={dish.imageUrl} alt="" fill sizes="92px" className="object-cover" />
                        </div>
                      )}

                      {dish.soldOut ? (
                        <span className="text-site-label text-text-secondary max-w-[16ch] text-right font-semibold">
                          Sold out today
                        </span>
                      ) : closed || browseOnly ? null : qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addDish({ slug: menu.slug, name: menu.name, side: menu.side, vendor: menu.vendor }, dish.id)}
                          className="bg-accent text-on-accent rounded-pill text-nav-link shrink-0 px-xl py-md font-bold transition-transform duration-(--duration-fast) hover:-translate-y-0.5 active:scale-95"
                        >
                          Add
                        </button>
                      ) : (
                        <QtyStepper
                          qty={qty}
                          name={dish.name}
                          onAdd={() => addDish({ slug: menu.slug, name: menu.name, side: menu.side, vendor: menu.vendor }, dish.id)}
                          onRemove={() => removeDish(dish.id)}
                        />
                      )}
                    </div>
                  );
                })}
              </section>
            ))
        )}
      </div>

      <aside className="bg-bg rounded-panel-sm p-xxl min-w-0 flex-[1_1_340px] lg:sticky lg:top-[100px]">
        <h2 className="text-h1 font-extrabold">{browseOnly ? "Customer view" : "Your order"}</h2>

        {browseOnly ? (
          <p className="text-site-label text-text-secondary mt-md">
            This is how customers see {menu.name}. You&rsquo;re signed in to your business, so ordering is switched off.
            Log out of it to order as a customer.
          </p>
        ) : cart && !inThisKitchen ? (
          <>
            <p className="bg-danger-bg text-danger-text rounded-field text-site-label mt-md px-md py-sm font-semibold">
              Your cart has {cartCount(cart)} item{cartCount(cart) === 1 ? "" : "s"} from {cart.kitchenName}
              {cart.side !== menu.side ? ` (${cart.side === "GROCERY" ? "groceries" : "food"})` : ""}. Adding here starts
              a new cart.
            </p>
            <ButtonLink href="/checkout" variant="muted" size="site" full className="mt-lg">
              Go to {cart.kitchenName}&rsquo;s cart
            </ButtonLink>
          </>
        ) : lines.length === 0 ? (
          <p className="text-site-label text-text-secondary mt-md">
            {closed ? `${menu.name} isn't taking orders right now.` : grocery ? "Nothing yet. Tap Add on a product to start." : "Nothing yet. Tap Add on a dish to start."}
          </p>
        ) : (
          <>
            {gone.length > 0 && (
              <p className="bg-danger-bg text-danger-text rounded-field text-site-label mt-md px-md py-sm font-semibold">
                {menu.name} has run out of something in your cart. It&rsquo;s been left out below.
              </p>
            )}
            <div className="gap-sm mt-md flex flex-col">
              {lines.map((line) => (
                <div key={line.dish.id} className="gap-sm text-site-label flex font-semibold">
                  <span className="text-accent-text shrink-0">{line.qty}×</span>
                  <span className="min-w-0 flex-1">{line.dish.name}</span>
                  <span className="shrink-0">{formatKobo(line.lineKobo)}</span>
                </div>
              ))}
            </div>
            <dl className="border-border text-site-body mt-lg gap-sm pt-md flex flex-col border-t">
              <div className="flex justify-between">
                <dt>Items</dt>
                <dd>{formatKobo(subtotalKobo)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Delivery from</dt>
                <dd>{formatKobo(menu.deliveryFromKobo)}</dd>
              </div>
              <div className="flex justify-between font-extrabold">
                <dt>Total from</dt>
                <dd>{formatKobo(subtotalKobo + menu.deliveryFromKobo)}</dd>
              </div>
            </dl>
            {issue && (
              <p className="bg-danger-bg text-danger-text rounded-field text-site-label mt-md px-md py-sm font-semibold">
                {issue.kind === "BELOW_MINIMUM"
                  ? `Add ${formatKobo(issue.shortfallKobo)} more to reach ${menu.name}'s ${formatKobo(menu.minOrderKobo ?? 0)} minimum.`
                  : issue.message}
              </p>
            )}
            <ButtonLink href="/checkout" variant="accent" size="site" full className="mt-lg">
              Go to checkout
            </ButtonLink>
            <p className="text-site-label text-text-secondary mt-md text-center">
              Delivery depends on distance. You see the exact fee before you pay, by card or transfer.
            </p>
          </>
        )}
        {!browseOnly && (
          <p className="bg-surface-raised rounded-field text-site-label text-text-secondary p-md mt-lg">
            Your cart holds one kitchen or store at a time. Adding from another starts a new cart.
          </p>
        )}
      </aside>
      </div>
    </div>
  );
}
