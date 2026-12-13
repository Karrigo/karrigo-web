/**
 * The facts the website states about the business. One file, so a price or a
 * policy changes in one place. Anything null is not yet decided and is simply
 * not shown: never publish a placeholder or a number nobody has confirmed.
 * Phone, WhatsApp, email and hours live in lib/contact.ts.
 */
export const SITE_CONFIG = {
  /** Karrigo's share of each sale, in percent. The store rate is awaiting the
   *  owner's confirmation. */
  commissionPercent: { kitchen: 15, store: 10 },
  /** A kitchen or store has this long to accept before the order cancels. */
  acceptMinutes: 3,
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.karrigo.eats",
  /** Null shows "Coming soon". */
  appStoreUrl: null as string | null,
  /** How long after delivery a problem can be reported, e.g. 24. */
  reportWithinHours: null as number | null,
  /** e.g. "3–5 working days". */
  refundTime: null as string | null,
  /** What a customer gets when an order is very late. Not yet policy. */
  lateOrderPolicy: null as string | null,
};
