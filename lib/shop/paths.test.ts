import { describe, expect, test } from "bun:test";

import { placeHref } from "./paths";

describe("placeHref", () => {
  test("placeHref_never_adds_grocery_type_for_kitchens", () => {
    expect(placeHref("amaka")).toBe("/k/amaka");
    expect(placeHref("amaka", "GROCERY")).toBe("/k/amaka");
    expect(placeHref("amaka", "GROCERY", "kitchen")).toBe("/k/amaka");
  });

  test("a store keeps its own route", () => {
    expect(placeHref("mart", "GROCERY", "store")).toBe("/stores/mart");
  });
});
