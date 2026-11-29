import { beforeEach, describe, expect, mock, test } from "bun:test";

const calls: { path: string; options?: { query?: Record<string, unknown> } }[] = [];

mock.module("server-only", () => ({}));
mock.module("@/lib/api/client", () => ({
  ApiError: class ApiError extends Error {},
  api: async (path: string, options?: { query?: Record<string, unknown> }) => {
    calls.push({ path, options });
    return path.startsWith("/kitchens/") ? { sections: [] } : [];
  },
}));

const { listKitchens, getKitchenMenu } = await import("./catalog");

beforeEach(() => {
  calls.length = 0;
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
