type Rating = { ratingAvg: number; ratingsCount: number };

type ReviewLike = {
  kitchen: ({ name: string } & Rating) | null;
  rider: ({ user: { name: string | null; phone: string | null } } & Rating) | null;
  menuItem: ({ name: string } & Rating) | null;
  storeProduct: ({ name: string } & Rating) | null;
};

/** What a review is about, for the admin list, and its rating as it now stands. */
export function reviewTarget(r: ReviewLike): { label: string; rating: Rating | null } {
  const pick = (t: Rating) => ({ ratingAvg: t.ratingAvg, ratingsCount: t.ratingsCount });
  if (r.menuItem) return { label: `${r.menuItem.name} (dish)`, rating: pick(r.menuItem) };
  if (r.storeProduct) return { label: `${r.storeProduct.name} (product)`, rating: pick(r.storeProduct) };
  if (r.rider) {
    const who = r.rider.user.name ?? r.rider.user.phone ?? "Rider";
    return { label: `${who} (rider)`, rating: pick(r.rider) };
  }
  // Kitchens are no longer rated; these are reviews from before.
  if (r.kitchen) return { label: `${r.kitchen.name} (kitchen, old)`, rating: pick(r.kitchen) };
  return { label: "—", rating: null };
}
