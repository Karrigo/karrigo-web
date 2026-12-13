import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { AreasPanel } from "@/components/site/AreasPanel";
import { Eyebrow } from "@/components/site/Eyebrow";
import { FaqList } from "@/components/site/FaqList";
import { FoodRail } from "@/components/site/FoodRail";
import { HeroSearch } from "@/components/site/HeroSearch";
import { KarrigoPicks, OpenNearYou, PlacesSkeleton } from "@/components/site/HomePlaces";
import { Icon, ShieldIcon } from "@/components/site/icons";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ButtonLink } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { cn } from "@/lib/cn";
import { supportLink } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/site-config";

const section = "max-w-page px-screen-x mx-auto w-full pt-section-sm md:pt-section";
const heading = "text-section-small md:text-section text-balance";

const STEPS = [
  { title: "Tell us where you are", body: "Type your area or a landmark everyone knows." },
  { title: "Pick a kitchen or a store", body: "Hot meals, or your provisions. Rice, oil, Indomie and more." },
  { title: "Pay by card or transfer", body: "Once your order is accepted, pay securely with Paystack. You see the delivery fee first." },
  { title: "Follow it to your door", body: "Watch your order's progress and call your rider if you need to." },
];

const REASONS = [
  { title: "Verified kitchens", body: "Our team checks a kitchen before it gets the Verified badge. Look for the shield.", icon: "shield" },
  { title: "Landmarks work", body: "No street address? Tell us the gate, the church or the junction.", icon: "pin" },
  { title: "Pay only for what's sent", body: "If a store is out of something, they remove it before accepting. You're only charged for the rest.", icon: "bag" },
  { title: "A real person answers", body: "Something wrong with an order? Message us and a person in Makurdi replies.", icon: "chat" },
] as const;

export default function HomePage() {
  const { commissionPercent, playStoreUrl, appStoreUrl } = SITE_CONFIG;
  const support = supportLink();

  return (
    // grow so the ground colour fills the viewport on short pages.
    <div className="bg-surface flex grow flex-col">
      <SiteNav />
      <ScrollReveal />

      <section className="max-w-page px-screen-x pt-md mx-auto w-full">
        <Screen mode="dark" className="rounded-panel-lg p-xxl md:p-pad-hero gap-xxl relative grid grid-cols-1 items-center overflow-hidden lg:grid-cols-2">
          <div className="gap-xl relative z-10 flex min-w-0 flex-col">
            <Eyebrow tone="onDark">Now delivering in Makurdi</Eyebrow>
            <h1 className="text-hero-small md:text-hero-split text-cream rise">
              <span className="sm:whitespace-nowrap">
                Food, gro<span className="text-accent-warm">cer</span>ies,
              </span>
              <span className="text-accent-text block">
                at your
                <br />
                doorstep.
              </span>
            </h1>
            <p className="text-lede-small md:text-lede text-text/75 rise rise-1 max-w-[42ch]">
              Order from the kitchens and stores near you. A Karrigo rider brings it over, wherever your landmark is.
            </p>
            <HeroSearch />
            <ul className="gap-sm text-site-chip flex flex-wrap">
              {["Verified kitchens", "Live order tracking", "Card or transfer"].map((label, i) => (
                <li key={label} className="bg-text/8 border-text/12 rounded-pill gap-xs px-md py-sm inline-flex items-center border font-bold">
                  {i === 0 && <ShieldIcon className="size-[16px]" />}
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[360px] min-w-0 sm:h-[560px]">
            <div aria-hidden className="bg-accent absolute top-1/2 left-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <Image
              src="/web/phone-groceries.webp"
              alt="The Karrigo app's groceries screen"
              width={477}
              height={940}
              priority
              sizes="(max-width: 640px) 160px, 240px"
              className="absolute top-[12%] left-[6%] h-[84%] w-auto"
            />
            <Image
              src="/web/phone-food.webp"
              alt="The Karrigo app's home screen with Food and Groceries tabs"
              width={542}
              height={1080}
              priority
              sizes="(max-width: 640px) 180px, 280px"
              className="absolute top-[2%] right-[8%] h-[96%] w-auto"
            />
          </div>
        </Screen>
      </section>

      <FoodRail />

      <section className={cn(section, "gap-xl flex flex-col")}>
        <div className="gap-lg flex flex-wrap items-end justify-between">
          <div>
            <Eyebrow>Karrigo Picks</Eyebrow>
            <h2 className={cn(heading, "mt-md")}>Verified kitchens in Makurdi</h2>
          </div>
          <ButtonLink href="/kitchens" variant="dark" size="site">
            See all kitchens <Icon name="arrow" />
          </ButtonLink>
        </div>
        <Suspense fallback={<PlacesSkeleton />}>
          <KarrigoPicks />
        </Suspense>
      </section>

      <section className={section}>
        <Suspense fallback={<PlacesSkeleton />}>
          <OpenNearYou />
        </Suspense>
      </section>

      <section data-aos="rise" className={section}>
        <h2 className={cn(heading, "mb-xl")}>Four steps to your gate</h2>
        <ol className="gap-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-theme={i === 1 ? "dark" : undefined}
              className="bg-bg text-text rounded-panel-sm p-xxl gap-md flex min-h-[190px] flex-col"
            >
              <span className="bg-accent text-on-accent grid size-9 place-items-center rounded-full font-extrabold">{i + 1}</span>
              <span className="text-site-title mt-sm font-extrabold">{step.title}</span>
              <span className="text-site-answer text-text-secondary">{step.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section data-aos="rise" className={section}>
        <h2 className={cn(heading, "mb-xl")}>Why Makurdi orders on Karrigo</h2>
        <ul className="gap-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <li key={reason.title} className="bg-bg rounded-panel-sm p-xxl gap-md flex flex-col">
              <span className="bg-accent/22 text-accent-text rounded-chip grid size-[54px] place-items-center">
                {reason.icon === "shield" ? <ShieldIcon className="size-[30px]" /> : <Icon name={reason.icon} className="size-[28px]" />}
              </span>
              <span className="text-site-title mt-xs font-extrabold">{reason.title}</span>
              <span className="text-site-answer text-text-secondary">{reason.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="areas" className={cn(section, "scroll-mt-xxl")}>
        <AreasPanel />
      </section>

      <section data-aos="rise" className={cn(section, "gap-lg grid grid-cols-1 lg:grid-cols-3")}>
        <div className="bg-accent text-on-accent rounded-panel-md p-xxl gap-md flex flex-col">
          <div className="bg-knob rounded-header relative h-[200px] overflow-hidden">
            <Image src="/web/bike.webp" alt="A delivery scooter" fill sizes="(max-width: 1024px) 100vw, 440px" className="object-contain" />
          </div>
          <h2 className="text-card-title-small">Ride with your own bike</h2>
          <p className="text-site-body">Accept the trips you want and get paid per trip. Tips are 100% yours.</p>
          <ButtonLink href="/partners/rider" variant="onAccent" size="site" className="mt-auto self-start">
            Apply to ride
          </ButtonLink>
        </div>
        <Screen mode="dark" className="rounded-panel-md p-xxl gap-md flex flex-col">
          <div className="rounded-header relative h-[200px] overflow-hidden">
            <Image src="/web/poundo.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 440px" className="object-cover" />
          </div>
          <h2 className="text-card-title-small text-cream">Put your kitchen on Karrigo</h2>
          <p className="text-site-body text-text/75">
            You cook, we bring the customers and the riders.{" "}
            <strong className="text-text font-bold">{commissionPercent.kitchen}% commission</strong>, no sign-up fee.
          </p>
          <ButtonLink href="/partners/kitchen" variant="accent" size="site" className="mt-auto self-start">
            List your kitchen
          </ButtonLink>
        </Screen>
        <div className="bg-cream text-on-accent rounded-panel-md p-xxl gap-md flex flex-col">
          <div className="rounded-header relative h-[200px] overflow-hidden">
            <Image
              src="/images/fikri-rasyid-ezeC8-clZSs-unsplash.jpg"
              alt="Shelves in a grocery store"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
          <h2 className="text-card-title-small">Sell your groceries on Karrigo</h2>
          <p className="text-site-body">
            New customers across Makurdi, without opening another branch.{" "}
            <strong className="font-bold">{commissionPercent.store}% commission</strong>, no sign-up fee.
          </p>
          <ButtonLink href="/partners/store" variant="onAccent" size="site" className="mt-auto self-start">
            Register your store
          </ButtonLink>
        </div>
      </section>

      <section data-aos="rise" className={cn(section, "gap-xxl grid grid-cols-1 items-start lg:grid-cols-[1fr_2fr]")}>
        <div className="gap-md flex flex-col">
          <h2 className={heading}>Things people ask us</h2>
          <p className="text-site-body text-text-secondary">
            Anything else? A real person in Makurdi answers
            {support ? (
              <>
                {" — "}
                <a href={support.href} className="text-accent-text font-bold underline">
                  {support.label.toLowerCase()}
                </a>
              </>
            ) : null}
            .
          </p>
          <Link href="/help" className="text-accent-text text-site-button gap-xs inline-flex items-center">
            Visit help <Icon name="arrow" />
          </Link>
        </div>
        <FaqList />
      </section>

      <section data-aos="rise" className={section}>
        <Screen mode="dark" className="rounded-panel-lg p-xxl md:p-pad-panel gap-xxl grid grid-cols-1 items-center overflow-hidden lg:grid-cols-2">
          <div className="gap-lg flex min-w-0 flex-col">
            <Eyebrow tone="onDark">Get the app</Eyebrow>
            <h2 className="text-panel-small md:text-panel text-cream text-balance">Food and groceries, one app.</h2>
            <p className="text-panel-body text-text/75 max-w-[40ch]">Save your landmarks and follow your order live.</p>
            <div className="gap-md flex flex-wrap items-center">
              <a href={playStoreUrl} className="bg-knob text-on-accent rounded-chip text-site-button px-xl py-md">
                Get it on Google Play
              </a>
              {appStoreUrl ? (
                <a href={appStoreUrl} className="bg-knob text-on-accent rounded-chip text-site-button px-xl py-md">
                  Download on the App Store
                </a>
              ) : (
                <span className="bg-text/8 border-text/12 rounded-chip text-site-button text-text/66 px-xl py-md border">
                  App Store: coming soon
                </span>
              )}
            </div>
            <div className="gap-lg hidden items-center md:flex">
              <Image
                src="/web/qr-play.svg"
                alt="QR code to download Karrigo on Google Play"
                width={96}
                height={96}
                unoptimized
                className="bg-knob rounded-field p-xs"
              />
              <span className="text-site-label text-text/75 max-w-[24ch]">
                On a laptop? Scan with your phone&rsquo;s camera to download.
              </span>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/web/phone-groceries.webp"
              alt="The Karrigo app's groceries screen"
              width={477}
              height={940}
              sizes="240px"
              className="h-phone-short w-auto"
            />
          </div>
        </Screen>
      </section>

      <section data-aos="rise" className="max-w-page px-screen-x pt-lg mx-auto w-full">
        <div className="bg-accent text-on-accent rounded-panel-lg px-xxl py-pad-panel gap-lg flex flex-col items-center text-center">
          <h2 className="text-cta-small md:text-cta text-balance">Hungry, or out of provisions?</h2>
          <p className="text-panel-body max-w-[46ch]">Order in your browser or the app, and follow your order to your gate.</p>
          <div className="gap-sm flex flex-wrap justify-center">
            <ButtonLink href="/kitchens" variant="onAccent" size="site">
              Order food
            </ButtonLink>
            <ButtonLink href="/stores" variant="accentMuted" size="site">
              Shop groceries
            </ButtonLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
