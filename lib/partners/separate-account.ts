export type PartnerSide = "kitchen" | "store";

/**
 * Kitchens and stores are separate accounts now: each has its own login, even
 * with the same email. Someone signed in to one who wants the other creates it
 * separately instead of adding it to the business they are in.
 */
export function separateAccountCopy(side: PartnerSide) {
  return {
    title: `A ${side} has its own account`,
    body: `Kitchens and stores are separate accounts now, each with its own login. If you already have a separate ${side} account, sign in with it; otherwise create one. You can use the same email; the password and details are separate.`,
    href: `/partners/${side}/login`,
    linkLabel: `Go to ${side} sign-in`,
  };
}
