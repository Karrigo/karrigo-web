import { describe, expect, test } from "bun:test";

import { authPageRedirect, type Sessions } from "./auth-pages";

const none: Sessions = { customer: false, kitchen: null, store: null };
const customer: Sessions = { ...none, customer: true };
const kitchen: Sessions = { ...none, kitchen: { kitchenId: "k1" } };
const kitchenNoKitchenYet: Sessions = { ...none, kitchen: { kitchenId: null } };
const store: Sessions = { ...none, store: { storeId: "s1" } };
const storeNoStoreYet: Sessions = { ...none, store: { storeId: null } };

describe("authPageRedirect: customer login and signup", () => {
  test("lets a signed-out visitor through", () => {
    expect(authPageRedirect("customer", none)).toBeNull();
  });
  test("sends a customer to the kitchens list", () => {
    expect(authPageRedirect("customer", customer)).toBe("/kitchens");
  });
  test("sends a signed-in kitchen to its console, never the customer form", () => {
    expect(authPageRedirect("customer", kitchen)).toBe("/my-kitchen");
  });
  test("sends a kitchen with no kitchen registered yet to the kitchen page", () => {
    expect(authPageRedirect("customer", kitchenNoKitchenYet)).toBe("/partners/kitchen");
  });
  test("sends a signed-in store to its console", () => {
    expect(authPageRedirect("customer", store)).toBe("/my-store");
  });
  test("sends a store with no store registered yet to the store page", () => {
    expect(authPageRedirect("customer", storeNoStoreYet)).toBe("/partners/store");
  });
  test("a customer session wins over a partner session on the customer page", () => {
    expect(authPageRedirect("customer", { ...kitchen, customer: true })).toBe("/kitchens");
  });
});

describe("authPageRedirect: kitchen login", () => {
  test("lets a signed-out visitor through", () => {
    expect(authPageRedirect("kitchen", none)).toBeNull();
  });
  test("sends a signed-in kitchen to its console", () => {
    expect(authPageRedirect("kitchen", kitchen)).toBe("/my-kitchen");
    expect(authPageRedirect("kitchen", kitchenNoKitchenYet)).toBe("/partners/kitchen");
  });
  test("lets a store owner through to add the kitchen", () => {
    expect(authPageRedirect("kitchen", store)).toBeNull();
  });
  test("lets a store owner through even if a customer session also exists", () => {
    expect(authPageRedirect("kitchen", { ...store, customer: true })).toBeNull();
  });
  test("sends a customer to the kitchens list", () => {
    expect(authPageRedirect("kitchen", customer)).toBe("/kitchens");
  });
});

describe("authPageRedirect: store login", () => {
  test("lets a signed-out visitor through", () => {
    expect(authPageRedirect("store", none)).toBeNull();
  });
  test("sends a signed-in store to its console", () => {
    expect(authPageRedirect("store", store)).toBe("/my-store");
    expect(authPageRedirect("store", storeNoStoreYet)).toBe("/partners/store");
  });
  test("lets a kitchen owner through to add the store", () => {
    expect(authPageRedirect("store", kitchen)).toBeNull();
  });
  test("sends a customer to the kitchens list", () => {
    expect(authPageRedirect("store", customer)).toBe("/kitchens");
  });
});
