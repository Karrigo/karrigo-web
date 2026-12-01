import type { Metadata } from "next";

import { StoreLogin } from "@/components/partners/StoreApply";
import { redirectIfSignedIn } from "@/lib/auth-pages.server";

export const metadata: Metadata = { title: "Store log in · Karrigo" };

export default async function StoreLoginPage() {
  // The store has its own session: a kitchen login does not open it, so a
  // kitchen owner may still reach this page to add the store. Anyone else
  // already signed in is sent on (see authPageRedirect).
  await redirectIfSignedIn("store");
  return <StoreLogin />;
}
