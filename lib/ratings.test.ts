import { describe, expect, test } from "bun:test";

import { MIN_RATINGS_TO_SHOW, ratingLabel } from "./ratings";

describe("ratingLabel", () => {
  test("is New until a dish or product has 3 ratings", () => {
    expect(MIN_RATINGS_TO_SHOW).toBe(3);
    expect(ratingLabel(0, 0)).toEqual({ kind: "new" });
    expect(ratingLabel(5, 1)).toEqual({ kind: "new" });
    expect(ratingLabel(4.5, 2)).toEqual({ kind: "new" });
  });

  test("shows the one-decimal average and the count from 3 ratings", () => {
    expect(ratingLabel(4.6, 3)).toEqual({ kind: "rated", text: "4.6 (3)" });
    expect(ratingLabel(4, 12)).toEqual({ kind: "rated", text: "4.0 (12)" });
  });

  test("rounds to one decimal", () => {
    expect(ratingLabel(4.5499, 10)).toEqual({ kind: "rated", text: "4.5 (10)" });
    expect(ratingLabel(4.55, 10)).toEqual({ kind: "rated", text: "4.6 (10)" });
  });

  test("shows nothing when the rating fields are missing (an older or cached API answer)", () => {
    expect(ratingLabel(undefined as unknown as number, undefined as unknown as number)).toEqual({ kind: "none" });
    expect(ratingLabel(4.5, undefined as unknown as number)).toEqual({ kind: "none" });
    expect(ratingLabel(Number.NaN, 5)).toEqual({ kind: "none" });
  });
});
