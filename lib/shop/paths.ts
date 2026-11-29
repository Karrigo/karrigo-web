import type { Side, Vendor } from "./types";

/** A place's page. A kitchen is food-only, so its page never names a side
 *  (`_side` is accepted for callers that still pass one, and ignored). A store
 *  has a page of its own, since its slug is its own. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept so existing callers need no change
export function placeHref(slug: string, _side: Side = "FOOD", vendor: Vendor = "kitchen"): string {
  return vendor === "store" ? `/stores/${slug}` : `/k/${slug}`;
}
