/** Questions and answers for the home and help pages. Every answer describes
 *  what the product does today. */
import { SITE_CONFIG } from "./site-config";

export type Faq = { q: string; a: string };

export const CUSTOMER_FAQS: Faq[] = [
  {
    q: "Do I need an account?",
    a: "Not to browse. You sign in with your email when you check out, and add a phone number so your rider can reach you.",
  },
  {
    q: "What if I don't have a street address?",
    a: "Give us your area and a landmark everyone knows. Your rider can also call you.",
  },
  {
    q: "How much is delivery?",
    a: "It depends on how far the kitchen or store is from you. You always see the fee before you pay.",
  },
  {
    q: "How do I pay?",
    a: "By card, bank transfer or USSD, processed securely by Paystack. You pay once the kitchen or store accepts your order. Cash on delivery isn't offered.",
  },
  {
    q: "What if a store is out of something?",
    a: "The store removes it before accepting your order, and you're only charged for what's sent.",
  },
  {
    q: "What if the kitchen doesn't answer?",
    a: `A kitchen or store has ${SITE_CONFIG.acceptMinutes} minutes to accept. If it doesn't, the order is cancelled and you aren't charged.`,
  },
];

export const PARTNER_FAQS: Faq[] = [
  { q: "Do I need a computer?", a: "No. You can run everything from your phone." },
  {
    q: "What if something is out of stock?",
    a: "Mark it sold out in one tap, or remove it from the order before you accept. The customer pays only for what you send.",
  },
  {
    q: "Can I serve both food and groceries?",
    a: "Yes, with two accounts. A kitchen sells food and a store sells groceries, and each has its own sign-in.",
  },
  {
    q: "What gets a kitchen Verified?",
    a: "Our team checks your kitchen and how you handle food. We give the badge, it is never paid for, and we can take it back.",
  },
];
