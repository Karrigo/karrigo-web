import type { Metadata } from "next";

import { KitchenLogin } from "@/components/partners/KitchenApply";
import { redirectIfSignedIn } from "@/lib/auth-pages.server";

export const metadata: Metadata = { title: "Kitchen log in · Karrigo" };

export default async function KitchenLoginPage() {
  // The kitchen has its own session: a store login does not open it, so a
  // store owner may still reach this page to add the kitchen. Anyone else
  // already signed in is sent on (see authPageRedirect).
  await redirectIfSignedIn("kitchen");
  return <KitchenLogin />;
}
