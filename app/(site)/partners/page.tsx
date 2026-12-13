import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/site/Eyebrow";
import { FaqList } from "@/components/site/FaqList";
import { PartnerContactForm } from "@/components/site/PartnerContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { SITE_CONFIG } from "@/lib/site-config";
import { PARTNER_FAQS } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Partner with Karrigo",
  description: "Cook, sell or ride with Karrigo in Makurdi: terms, how joining works and how you get paid.",
};

const heading = "text-section-small md:text-section text-balance";

const { commissionPercent, acceptMinutes } = SITE_CONFIG;

/** One row per term: kitchens, stores, riders. */
const TERMS = [
  ["Commission", `${commissionPercent.kitchen}% on food orders`, `${commissionPercent.store}% on grocery orders`, "—"],
  ["Sign-up fee", "None", "None", "None"],
  ["You need", "A kitchen and a phone", "A store and a phone", "Your own bike, NIN, licence, guarantor, smartphone"],
  ["Orders arrive", "In the partner app or on this website", "In the partner app or on this website", "In the partner app"],
  ["You get paid", "To your bank account", "To your bank account", "Per trip, plus 100% of tips"],
  ["You respond within", `${acceptMinutes} minutes`, `${acceptMinutes} minutes`, "Accept the trips you want"],
];

const STEPS = [
  { title: "Register", body: "Apply on this website or in the partner app. Kitchens sell food; stores sell groceries." },
  { title: "We review", body: "Our team checks your details and photos before you go live." },
  { title: "Add your menu", body: "Add each dish or product with a photo, a name and a price." },
  { title: "Go live", body: "Switch to open. Orders come in and a rider collects them." },
];

export default function PartnersPage() {
  return (
    <main className="max-w-page px-screen-x pt-md mx-auto w-full">
      <Screen mode="dark" className="rounded-panel-lg p-xxl md:p-pad-panel gap-xxl grid grid-cols-1 items-center overflow-hidden lg:grid-cols-2">
        <div className="gap-lg flex min-w-0 flex-col">
          <Eyebrow tone="onDark">Partner with Karrigo</Eyebrow>
          <h1 className="text-hero-small md:text-hero-split text-cream">
            More orders,
            <span className="text-accent-text block">less wahala.</span>
          </h1>
          <p className="text-lede-small md:text-lede text-text/75 max-w-[44ch]">
            Kitchens, stores and riders work with Karrigo from a phone. Take orders, pick and pack, deliver, and get paid.
          </p>
          <div className="gap-sm flex flex-wrap">
            <ButtonLink href="/partners/kitchen" variant="accent" size="site">
              List your kitchen
            </ButtonLink>
            <Link href="/partners/store" className="bg-cream text-on-accent rounded-pill text-site-button h-button-height px-xl inline-flex items-center">
              Register your store
            </Link>
            <Link href="/partners/rider" className="border-text/28 rounded-pill text-site-button h-button-height px-xl inline-flex items-center border">
              Apply to ride
            </Link>
          </div>
          <p id="login" className="text-site-label text-text/75 scroll-mt-xxl">
            Already a partner? Log in to your{" "}
            <Link href="/partners/kitchen/login" className="text-accent-text font-bold underline">
              kitchen
            </Link>{" "}
            or{" "}
            <Link href="/partners/store/login" className="text-accent-text font-bold underline">
              store
            </Link>
            .
          </p>
        </div>
        <div className="relative flex h-[380px] justify-center sm:h-[480px]">
          <div aria-hidden className="bg-accent absolute top-1/2 left-1/2 aspect-square h-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <Image
            src="/web/phone-partner.webp"
            alt="The Karrigo partner app showing a new order"
            width={481}
            height={960}
            priority
            sizes="(max-width: 640px) 190px, 240px"
            className="relative h-full w-auto"
          />
        </div>
      </Screen>

      <section className="pt-section-sm md:pt-section">
        <h2 className={heading}>The terms, in one place</h2>
        <div className="bg-bg rounded-panel-sm mt-xl overflow-x-auto" tabIndex={0} role="region" aria-label="Partner terms">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="text-eyebrow text-text-secondary uppercase">
                <td />
                {["Kitchens", "Stores", "Riders"].map((c) => (
                  <th key={c} scope="col" className="p-lg">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TERMS.map(([term, ...values]) => (
                <tr key={term} className="border-border border-t">
                  <th scope="row" className="text-site-question p-lg">
                    {term}
                  </th>
                  {values.map((value, i) => (
                    <td key={i} className="text-site-body p-lg">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pt-section-sm md:pt-section">
        <h2 className={heading}>How joining works</h2>
        <ol className="gap-md mt-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="bg-bg rounded-step p-xxl gap-md flex flex-col">
              <span className="text-section-small text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-site-title font-extrabold">{step.title}</span>
              <span className="text-site-answer text-text-secondary">{step.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="join" className="gap-xl pt-section-sm md:pt-section grid grid-cols-1 items-start lg:grid-cols-2">
        <div>
          <h2 className={`${heading} mb-xl`}>Questions partners ask</h2>
          <FaqList items={PARTNER_FAQS} />
        </div>
        <Screen mode="dark" className="rounded-panel-md p-xxl md:p-pad-card">
          <PartnerContactForm />
        </Screen>
      </section>
    </main>
  );
}
