import { beforeEach, describe, expect, mock, test } from "bun:test";

const calls: { path: string; options: { method?: string; body?: unknown; query?: Record<string, unknown> } }[] = [];
let pages: Record<number, unknown> = {};
let fail: Error | null = null;

mock.module("next/cache", () => ({ revalidatePath: () => undefined }));
mock.module("@/lib/admin/session", () => ({
  requireAdmin: async () => ({ role: "SUPER_ADMIN" }),
  requireSuperAdmin: async () => ({ role: "SUPER_ADMIN" }),
}));
mock.module("@/lib/api/client", () => ({
  ApiError: class ApiError extends Error {},
  api: async (path: string, options: { method?: string; body?: unknown; query?: Record<string, unknown> }) => {
    calls.push({ path, options });
    if (fail) throw fail;
    if (options?.query?.page !== undefined) return pages[Number(options.query.page)];
    return {};
  },
}));

const { storeProducts, flagStoreProduct } = await import("../../app/(admin)/admin/moderation-actions");

const item = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  name: `Product ${id}`,
  priceNaira: 9000,
  unit: "bag",
  imageUrl: null,
  isSoldOut: false,
  isFlagged: false,
  sectionName: "Staples",
  ...over,
});

beforeEach(() => {
  calls.length = 0;
  pages = {};
  fail = null;
});

describe("storeProducts", () => {
  test("reads every page of the store's products and returns them in kobo", async () => {
    pages = {
      1: { items: [item("a"), item("b")], total: 3, page: 1, pageSize: 100 },
      2: { items: [item("c", { unit: null, sectionName: null })], total: 3, page: 2, pageSize: 100 },
    };
    const result = await storeProducts("s 1");
    expect(result).toEqual({
      ok: true,
      products: [
        { id: "a", name: "Product a", section: "Staples", priceKobo: 900000, unit: "bag" },
        { id: "b", name: "Product b", section: "Staples", priceKobo: 900000, unit: "bag" },
        { id: "c", name: "Product c", section: "", priceKobo: 900000, unit: "" },
      ],
    });
    expect(calls.map((c) => c.path)).toEqual(["/admin/stores/s%201/products", "/admin/stores/s%201/products"]);
    expect(calls[0].options.query).toEqual({ page: 1, pageSize: 100 });
  });

  test("leaves out products that are already flagged", async () => {
    pages = { 1: { items: [item("a"), item("b", { isFlagged: true })], total: 2, page: 1, pageSize: 100 } };
    const result = await storeProducts("s1");
    expect(result.ok && result.products.map((p) => p.id)).toEqual(["a"]);
  });

  test("an empty store has no products and makes one request", async () => {
    pages = { 1: { items: [], total: 0, page: 1, pageSize: 100 } };
    expect(await storeProducts("s1")).toEqual({ ok: true, products: [] });
    expect(calls).toHaveLength(1);
  });

  test("a backend failure is returned, not thrown", async () => {
    fail = new Error("Store not found.");
    expect(await storeProducts("nope")).toEqual({ ok: false, error: "Store not found." });
  });
});

describe("flagStoreProduct", () => {
  test("POSTs the note to the store-product flag route", async () => {
    const result = await flagStoreProduct("p 1", "  Not what the photo shows  ");
    expect(result.ok).toBe(true);
    expect(calls[0].path).toBe("/admin/store-products/p%201/flag");
    expect(calls[0].options).toMatchObject({ method: "POST", body: { note: "Not what the photo shows" } });
  });

  test("refuses a blank note before any request", async () => {
    const result = await flagStoreProduct("p1", "   ");
    expect(result.ok).toBe(false);
    expect(calls).toHaveLength(0);
  });
});
