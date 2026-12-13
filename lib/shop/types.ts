/**
 * The ordering flow's view of karrigo-be: money already in kobo, nothing the
 * customer has no use for (payout accounts, review notes). Safe in client
 * components.
 */

export type ShopDish = {
  id: string;
  name: string;
  description: string;
  priceKobo: number;
  soldOut: boolean;
  /** Customers' average rating of this dish or product, and how many ratings. */
  ratingAvg: number;
  ratingsCount: number;
  imageUrl: string | null;
  tags: string[];
  /** Names of the global categories the item is filed under; empty if none. */
  categories: string[];
  /** How a grocery product is sold, "1 kg" or "pack of 6". Empty for food. */
  unit: string;
};

export type ShopSection = {
  id: string;
  label: string;
  note: string | null;
  dishes: ShopDish[];
};

/** A kitchen, or a store (its own business with its own catalog). Both are
 *  browsed, carted and ordered the same way; only the backend line differs. */
export type Vendor = "kitchen" | "store";

export type ShopKitchen = {
  id: string;
  /** Which kind of place this is. A store sells groceries only. */
  vendor: Vendor;
  slug: string;
  name: string;
  emoji: string | null;
  cuisine: string;
  area: string;
  landmarkNote: string | null;
  imageUrl: string | null;
  open: boolean;
  /** Today's closing time and the next opening, 24h "HH:mm". Only stores
   *  publish their hours. */
  closesAt?: string | null;
  opensNext?: { daysAhead: number; time: string } | null;
  /** The kitchen's own words, e.g. "Closed for Sallah". */
  notice: string | null;
  /** The least delivery can cost from here: the kitchen's rider base fee
   *  (₦1,500 if it has not set one). The real fee also grows with distance
   *  and is fixed when the order is placed, so always show this as "from". */
  deliveryFromKobo: number;
  rating: number;
  ratingsCount: number;
  /** A store's own rules, from the backend. Only applied to grocery orders. */
  minOrderKobo: number | null;
  maxItems: number | null;
  /** Admin-verified label. False when the API did not say. */
  verified: boolean;
  /** Delivered orders; absent on older API responses. Shown via formatOrderCount. */
  completedOrdersCount?: number;
};

/** The two things a customer can order. A place serving both has a page for each. */
export type Side = "FOOD" | "GROCERY";

export type ShopMenu = ShopKitchen & { side: Side; sections: ShopSection[] };

export type Customer = {
  id: string;
  name: string;
  /** Null until the customer adds one (sign-up asks only for an email). */
  phone: string | null;
  email: string | null;
  /** Store credit, applied in full at the next checkout. */
  creditKobo: number;
};

/** The cart priced against the live menu. */
export type PricedLine = {
  dishId: string;
  name: string;
  qty: number;
  unitKobo: number;
  lineKobo: number;
};

export type PricedCart = {
  side: Side;
  kitchen: ShopKitchen;
  lines: PricedLine[];
  /** Names of dishes that sold out or left the menu since they were added. */
  unavailable: string[];
  count: number;
  subtotalKobo: number;
  /** Same "from" figure as the kitchen's: an estimate, not the charge. */
  deliveryFromKobo: number;
  /** subtotal + deliveryFromKobo — the least the order can come to. */
  estimatedTotalKobo: number;
};
