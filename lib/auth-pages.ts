/**
 * Who may open a sign-in or sign-up page. Signed in already means there is
 * nothing to sign in to, so the page sends you where you belong. The one
 * exception is the business owner adding the other side: a kitchen owner may
 * open the store sign-in and a store owner the kitchen sign-in, because that
 * is how the second account is added.
 *
 * Pure so it can be tested without cookies; `redirectIfSignedIn`
 * (auth-pages.server.ts) feeds it the real sessions.
 */

export type AuthPage = "customer" | "kitchen" | "store";

export type Sessions = {
  customer: boolean;
  kitchen: { kitchenId: string | null } | null;
  store: { storeId: string | null } | null;
};

const CUSTOMER_HOME = "/kitchens";

const kitchenHome = (s: NonNullable<Sessions["kitchen"]>) => (s.kitchenId ? "/my-kitchen" : "/partners/kitchen");
const storeHome = (s: NonNullable<Sessions["store"]>) => (s.storeId ? "/my-store" : "/partners/store");

/** Where to send the visitor instead of showing the page, or null to show it.
 *  The page's own role is checked first, then the others in a fixed order. */
export function authPageRedirect(page: AuthPage, sessions: Sessions): string | null {
  const { customer, kitchen, store } = sessions;

  if (page === "kitchen") {
    if (kitchen) return kitchenHome(kitchen);
    if (store) return null; // adding the kitchen to a store owner's business
    return customer ? CUSTOMER_HOME : null;
  }
  if (page === "store") {
    if (store) return storeHome(store);
    if (kitchen) return null; // adding the store to a kitchen owner's business
    return customer ? CUSTOMER_HOME : null;
  }

  if (customer) return CUSTOMER_HOME;
  if (kitchen) return kitchenHome(kitchen);
  if (store) return storeHome(store);
  return null;
}
