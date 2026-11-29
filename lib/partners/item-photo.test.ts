import { describe, expect, test } from "bun:test";

import { ITEM_PHOTO_MAX_BYTES, itemPhotoProblem } from "./item-photo";

const file = (type: string, size: number) => ({ type, size });

describe("itemPhotoProblem (a new dish or product needs a photo)", () => {
  test("no file is a problem", () => {
    expect(itemPhotoProblem(null)).toBe("Choose a photo first.");
    expect(itemPhotoProblem(undefined)).toBe("Choose a photo first.");
    expect(itemPhotoProblem(file("image/png", 0))).toBe("Choose a photo first.");
  });

  test("the wrong type is a problem", () => {
    expect(itemPhotoProblem(file("application/pdf", 1000))).toBe("Use a JPG, PNG or WebP photo.");
    expect(itemPhotoProblem(file("image/gif", 1000))).toBe("Use a JPG, PNG or WebP photo.");
  });

  test("over 2.5 MB is a problem", () => {
    expect(ITEM_PHOTO_MAX_BYTES).toBe(2.5 * 1024 * 1024);
    expect(itemPhotoProblem(file("image/jpeg", ITEM_PHOTO_MAX_BYTES + 1))).toBe(
      "That photo is too large. Try a smaller one.",
    );
  });

  test("a small jpeg, png or webp is fine, up to exactly 2.5 MB", () => {
    for (const type of ["image/jpeg", "image/png", "image/webp"]) {
      expect(itemPhotoProblem(file(type, 1000))).toBeNull();
    }
    expect(itemPhotoProblem(file("image/png", ITEM_PHOTO_MAX_BYTES))).toBeNull();
  });
});
