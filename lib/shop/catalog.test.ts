import { beforeEach, describe, expect, mock, test } from "bun:test";

let override: unknown = null;
const calls: { path: string; options?: { query?: Record<string, unknown> } }[] = [];

mock.module("server-only", () => ({}));
mock.module("@/lib/api/client", () => ({
  ApiError: class ApiError extends Error {},
  api: async (path: string, options?: { query?: Record<string, unknown> }) => {
    calls.push({ path, options });
    if (override) return override;
    return path.startsWith("/kitchens/") ? { sections: [] } : [];
  },
}));

const { listKitchens, getKitchenMenu, getStoreMenu } = await import("./catalog");

beforeEach(() => {
  calls.length = 0;
  override = null;
});

describe("kitchens are food-only", () => {
  test("listKitchens_grocery_makes_no_kitchens_request", async () => {
    await listKitchens("GROCERY");
    expect(calls.map((c) => c.path)).toEqual(["/stores"]);
  });

  test("listKitchens_food_sends_no_grocery_type", async () => {
    await listKitchens("FOOD");
    expect(calls.map((c) => c.path)).toEqual(["/kitchens"]);
  });

  test("getKitchenMenu_always_food_and_sends_no_type", async () => {
    const menu = await getKitchenMenu("amaka");
    expect(menu?.side).toBe("FOOD");
    expect(calls[0].options?.query?.type).toBeUndefined();
  });
});

describe("dishes and products carry their rating", () => {
  const vendor = { id: "v1", slug: "v", name: "V", status: "ACTIVE", area: "Wurukum", isOpen: true };

  test("a kitchen's dishes get ratingAvg and ratingsCount", async () => {
    override = {
      ...vendor,
      sections: [
        {
          id: "s1",
          label: "Mains",
          note: null,
          items: [
            { id: "m1", name: "Jollof", description: null, priceNaira: 2500, isSoldOut: false, imageUrl: null, tags: [], sortOrder: 1, unit: null, categories: [], ratingAvg: 4.6, ratingsCount: 12 },
          ],
        },
      ],
    };
    const menu = await getKitchenMenu("v");
    expect(menu?.sections[0].dishes[0]).toMatchObject({ ratingAvg: 4.6, ratingsCount: 12 });
  });

  test("a store's products get ratingAvg and ratingsCount", async () => {
    override = {
      ...vendor,
      sections: [
        {
          id: "s1",
          label: "Grains",
          note: null,
          products: [
            { id: "p1", name: "Rice", description: null, priceNaira: 2000, isSoldOut: false, imageUrl: null, unit: "1 kg", categories: [], ratingAvg: 3.5, ratingsCount: 4 },
          ],
        },
      ],
    };
    const menu = await getStoreMenu("v");
    expect(menu?.sections[0].dishes[0]).toMatchObject({ ratingAvg: 3.5, ratingsCount: 4 });
  });
});
