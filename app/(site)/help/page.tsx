import type { Metadata } from "next";
import Link from "next/link";

import { AreaRequest } from "@/components/site/AreaRequest";
import { HelpCenter } from "@/components/site/HelpCenter";
import { Icon } from "@/components/site/icons";
import { Screen } from "@/components/ui/Screen";
import { CONTACT, supportLink } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/site-config";
import { CUSTOMER_FAQS, type Faq } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Help — Karrigo",
  description: "Orders, payments, refunds and delivery areas, and how to reach a person.",
};

const { acceptMinutes, reportWithinHours, refundTime, lateOrderPolicy } = SITE_CONFIG;

/** Rows whose policy is not decided yet (lib/site-config.ts) are left out. */
const REFUNDS: Faq[] = [
  { q: "Cancel before the kitchen accepts", a: "Cancel from your order page. You haven't paid yet, so there is nothing to refund." },
  { q: "Kitchen or store rejects your order", a: "You aren't charged." },
  { q: `No answer within ${acceptMinutes} minutes`, a: "The order is cancelled and you aren't charged." },
  { q: "Items removed because they're out of stock", a: "You're only charged for what's sent." },
  {
    q: "Something missing or wrong on delivery",
    a: `Message us${reportWithinHours ? ` within ${reportWithinHours} hours` : ""} with your order code and a photo. We refund or credit the item.`,
  },
  ...(lateOrderPolicy ? [{ q: "Order very late", a: lateOrderPolicy }] : []),
  ...(refundTime ? [{ q: "How long refunds take", a: `${refundTime}, back to your card or bank account.` }] : []),
];

const SHORTCUTS = [
  { href: "/orders", title: "Where's my order?", body: "Open your orders and follow it." },
  { href: "#refunds", title: "Payments & refunds", body: "What you're charged, and when you're not." },
  { href: "/areas", title: "Delivery areas", body: "See every area we deliver to." },
  { href: "#contact", title: "Talk to a person", body: "A real person in Makurdi replies." },
];

export default function HelpPage() {
  const support = supportLink();

  return (
    <main className="max-w-page px-screen-x pt-md mx-auto w-full">
      <HelpCenter refunds={REFUNDS} faqs={CUSTOMER_FAQS} shortcuts={SHORTCUTS}>
        <Screen mode="dark" className="rounded-panel-sm p-xxl gap-lg scroll-mt-xxl flex flex-col">
          <h2 id="contact" className="text-panel-small text-cream scroll-mt-pad-panel">
            Talk to a person
          </h2>
          {support && (
            <a href={support.href} className="bg-accent text-on-accent rounded-pill text-site-button gap-sm py-lg flex items-center justify-center">
              <Icon name="chat" />
              {support.label}
            </a>
          )}
          <dl className="text-site-answer text-text/75 gap-sm flex flex-col">
            {CONTACT.phone && (
              <div>
                <dt className="inline">Call: </dt>
                <dd className="text-text inline font-bold">
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
                </dd>
              </div>
            )}
            {CONTACT.email && (
              <div>
                <dt className="inline">Email: </dt>
                <dd className="text-text inline font-bold">{CONTACT.email}</dd>
              </div>
            )}
            {CONTACT.hours && (
              <div>
                <dt className="inline">Hours: </dt>
                <dd className="text-text inline font-bold">{CONTACT.hours}</dd>
              </div>
            )}
          </dl>
          <Link href="/contact" className="text-accent-text text-site-button underline">
            Make a complaint
          </Link>
          <AreaRequest />
        </Screen>
      </HelpCenter>
    </main>
  );
}
