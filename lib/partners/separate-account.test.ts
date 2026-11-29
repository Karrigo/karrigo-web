import { describe, expect, test } from "bun:test";

import { separateAccountCopy } from "./separate-account";

describe("separateAccountCopy", () => {
  test("tells a store owner a kitchen is a separate account and points to the kitchen sign-in", () => {
    const copy = separateAccountCopy("kitchen");
    expect(copy.title).toBe("A kitchen has its own account");
    expect(copy.body).toContain("separate account");
    expect(copy.href).toBe("/partners/kitchen/login");
    expect(copy.linkLabel).toBe("Go to kitchen sign-in");
  });

  test("tells a kitchen owner a store is a separate account and points to the store sign-in", () => {
    const copy = separateAccountCopy("store");
    expect(copy.title).toBe("A store has its own account");
    expect(copy.href).toBe("/partners/store/login");
    expect(copy.linkLabel).toBe("Go to store sign-in");
  });

  test("never promises a shared login or carried-over details", () => {
    for (const side of ["kitchen", "store"] as const) {
      const text = JSON.stringify(separateAccountCopy(side)).toLowerCase();
      expect(text).not.toContain("same login");
      expect(text).not.toContain("already set up");
    }
  });

  test("points someone who already has the account to sign in with it", () => {
    for (const side of ["kitchen", "store"] as const) {
      expect(separateAccountCopy(side).body).toMatch(/already have a separate/i);
    }
  });
});
