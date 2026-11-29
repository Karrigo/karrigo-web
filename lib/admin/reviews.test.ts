import { describe, expect, test } from "bun:test";

import { reviewTarget } from "./reviews";

const none = { kitchen: null, rider: null, menuItem: null, storeProduct: null };

describe("reviewTarget (what an admin sees a review is about)", () => {
  test("a dish shows its name and current rating", () => {
    expect(reviewTarget({ ...none, menuItem: { name: "Jollof", ratingAvg: 4.5, ratingsCount: 8 } })).toEqual({
      label: "Jollof (dish)",
      rating: { ratingAvg: 4.5, ratingsCount: 8 },
    });
  });

  test("a grocery product shows its name and current rating", () => {
    expect(reviewTarget({ ...none, storeProduct: { name: "Rice", ratingAvg: 3, ratingsCount: 2 } })).toEqual({
      label: "Rice (product)",
      rating: { ratingAvg: 3, ratingsCount: 2 },
    });
  });

  test("a rider shows their name, or phone, or Customer-style fallback", () => {
    const rider = (user: { name: string | null; phone: string | null }) => ({
      ...none,
      rider: { user, ratingAvg: 2, ratingsCount: 5 },
    });
    expect(reviewTarget(rider({ name: "Tunde", phone: "+2348000000000" })).label).toBe("Tunde (rider)");
    expect(reviewTarget(rider({ name: null, phone: "+2348000000000" })).label).toBe("+2348000000000 (rider)");
    expect(reviewTarget(rider({ name: null, phone: null })).label).toBe("Rider (rider)");
  });

  test("an old kitchen review is marked as old", () => {
    expect(reviewTarget({ ...none, kitchen: { name: "Amaka's", ratingAvg: 4, ratingsCount: 3 } }).label).toBe(
      "Amaka's (kitchen, old)",
    );
  });

  test("a review with no target shows a dash and no rating", () => {
    expect(reviewTarget(none)).toEqual({ label: "—", rating: null });
  });
});
