import "server-only";

import { redirect } from "next/navigation";

import { getPartner } from "@/lib/partners/data";
import { getCustomer } from "@/lib/shop/session";
import { authPageRedirect, type AuthPage } from "./auth-pages";

/** Call first in a sign-in or sign-up page: anyone already signed in is sent
 *  on instead of seeing the form (see authPageRedirect for the rules). */
export async function redirectIfSignedIn(page: AuthPage): Promise<void> {
  const [customer, kitchen, store] = await Promise.all([getCustomer(), getPartner("kitchen"), getPartner("store")]);
  const to = authPageRedirect(page, {
    customer: customer !== null,
    kitchen: kitchen && { kitchenId: kitchen.kitchenId },
    store: store && { storeId: store.storeId },
  });
  if (to) redirect(to);
}
