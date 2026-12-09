import { beforeEach, describe, expect, mock, test } from "bun:test";

const revalidated: string[] = [];
const calls: { path: string; options: { method?: string; body?: unknown; scope?: string } }[] = [];
let fail: Error | null = null;
let heroImageUrl: string | null = "https://img/new.jpg";

mock.module("next/cache", () => ({ revalidatePath: (path: string) => revalidated.push(path) }));
mock.module("@/lib/admin/session", () => ({
  requireAdmin: async () => ({ role: "MODERATOR" }),
  requireSuperAdmin: async () => ({ role: "SUPER_ADMIN" }),
}));
mock.module("@/lib/api/client", () => ({
  ApiError: class ApiError extends Error {},
  api: async (path: string, options: { method?: string; body?: unknown; scope?: string }) => {
    calls.push({ path, options });
    if (fail) throw fail;
    return { heroImageUrl, imageUrl: heroImageUrl };
  },
}));

const { setHeroImage, setItemImage } = await import("../../app/(admin)/admin/moderation-actions");

const formWith = (file: File | string | null) => {
  const form = new FormData();
  if (file !== null) form.set("file", file);
  return form;
};
const image = (type = "image/jpeg", size = 1024) => new File([new Uint8Array(size)], "hero.jpg", { type });

beforeEach(() => {
  revalidated.length = 0;
  calls.length = 0;
  fail = null;
  heroImageUrl = "https://img/new.jpg";
});

describe("setHeroImage", () => {
  test("a moderator can POST a kitchen image and gets the new URL back", async () => {
    const result = await setHeroImage("kitchens", "k 1", formWith(image()));
    expect(result).toEqual({ ok: true, message: "Kitchen image updated", imageUrl: "https://img/new.jpg" });
    expect(calls).toHaveLength(1);
    expect(calls[0].path).toBe("/admin/kitchens/k%201/hero-image");
    expect(calls[0].options).toMatchObject({ method: "POST", scope: "admin" });
    expect((calls[0].options.body as FormData).get("file")).toBeInstanceOf(File);
    expect(revalidated).toEqual(["/admin"]);
  });

  test("a store goes to the store route", async () => {
    const result = await setHeroImage("stores", "s1", formWith(image("image/png")));
    expect(result).toMatchObject({ ok: true, message: "Store image updated" });
    expect(calls[0].path).toBe("/admin/stores/s1/hero-image");
  });

  test.each([
    ["no file", null],
    ["text instead of a file", "not a file"],
    ["a PDF", image("application/pdf")],
    ["an image over 8 MB", image("image/jpeg", 8 * 1024 * 1024 + 1)],
  ])("rejects %s without calling the backend", async (_name, file) => {
    const result = await setHeroImage("kitchens", "k1", formWith(file));
    expect(result.ok).toBe(false);
    expect(calls).toHaveLength(0);
    expect(revalidated).toHaveLength(0);
  });

  test("a backend failure is returned, not thrown, and nothing is revalidated", async () => {
    fail = new Error("Kitchen not found.");
    const result = await setHeroImage("kitchens", "k1", formWith(image()));
    expect(result).toEqual({ ok: false, error: "Kitchen not found." });
    expect(revalidated).toHaveLength(0);
  });
});

describe("setItemImage", () => {
  test("a dish photo goes to the kitchen's items route and returns the new URL", async () => {
    const result = await setItemImage("kitchens", "k 1", "i/2", formWith(image()));
    expect(result).toEqual({ ok: true, message: "Dish photo updated", imageUrl: "https://img/new.jpg" });
    expect(calls[0].path).toBe("/admin/kitchens/k%201/items/i%2F2/image");
    expect(calls[0].options).toMatchObject({ method: "POST", scope: "admin" });
    expect(revalidated).toEqual(["/admin"]);
  });

  test("a product photo goes to the store's products route", async () => {
    await setItemImage("stores", "s1", "p1", formWith(image("image/webp")));
    expect(calls[0].path).toBe("/admin/stores/s1/products/p1/image");
  });

  test("a bad file is refused before any request", async () => {
    const result = await setItemImage("kitchens", "k1", "i1", formWith(image("application/pdf")));
    expect(result.ok).toBe(false);
    expect(calls).toHaveLength(0);
  });

  test("a backend failure (item not in that kitchen) is returned, not thrown", async () => {
    fail = new Error("Dish not found in this kitchen.");
    const result = await setItemImage("kitchens", "k1", "i1", formWith(image()));
    expect(result).toEqual({ ok: false, error: "Dish not found in this kitchen." });
    expect(revalidated).toHaveLength(0);
  });
});
