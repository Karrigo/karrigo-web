"use client";

import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/cn";
import type { Faq } from "@/lib/site-content";
import { Eyebrow } from "./Eyebrow";
import { FaqList } from "./FaqList";
import { Icon } from "./icons";

/** The help page's search box and everything it searches: the refund table and
 *  the questions. The contact card arrives as children, between the two. */
export function HelpCenter({
  refunds,
  faqs,
  shortcuts,
  children,
}: {
  refunds: Faq[];
  faqs: Faq[];
  shortcuts: { href: string; title: string; body: string }[];
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const match = (f: Faq) => !q || `${f.q} ${f.a}`.toLowerCase().includes(q);
  const rows = refunds.filter(match);
  const questions = faqs.filter(match);

  return (
    <>
      <div data-theme="dark" data-panel="dark" className="bg-bg text-text rounded-panel-lg p-xxl md:p-pad-panel gap-lg flex flex-col items-start">
        <Eyebrow tone="onDark">Help</Eyebrow>
        <h1 className="text-hero-small md:text-hero-split text-cream">How can we help?</h1>
        <label data-theme="light" className="bg-bg text-text rounded-pill gap-sm px-xl flex w-full max-w-[620px] items-center">
          <Icon name="search" className="text-text-secondary" />
          <span className="sr-only">Search help</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: refund, landmark, payment…"
            className="text-site-body placeholder:text-text-secondary py-lg min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
      </div>

      <ul className="gap-md pt-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {shortcuts.map((s, i) => (
          <li key={s.title}>
            <Link
              href={s.href}
              className={cn(
                "rounded-step p-xxl gap-sm flex h-full flex-col transition-transform duration-(--duration-normal) hover:-translate-y-1",
                i === shortcuts.length - 1 ? "bg-accent text-on-accent" : "bg-bg",
              )}
            >
              <span className="text-site-title font-extrabold">{s.title}</span>
              <span className="text-site-label opacity-80">{s.body}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="gap-xl pt-pad-card grid grid-cols-1 items-start lg:grid-cols-[2fr_1fr]">
        <section id="refunds" className="bg-bg rounded-panel-sm p-xxl scroll-mt-xxl">
          <span id="payment" className="scroll-mt-xxl" />
          <h2 className="text-panel-small">Refunds and cancellations</h2>
          <p className="text-site-body text-text-secondary mt-sm mb-md">
            The short version. See our{" "}
            <Link href="/terms" className="text-accent-text font-bold underline">
              terms
            </Link>{" "}
            for the rest.
          </p>
          {rows.length === 0 ? (
            <p className="text-site-body text-text-secondary border-border border-t py-lg">
              Nothing here matches “{query.trim()}”.
            </p>
          ) : (
            <dl>
              {rows.map((row) => (
                <div key={row.q} className="border-border py-lg gap-x-xl gap-y-xs grid grid-cols-1 border-t md:grid-cols-2">
                  <dt className="text-site-question">{row.q}</dt>
                  <dd className="text-site-body text-text-secondary">{row.a}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
        {children}
      </div>

      <section className="pt-pad-card">
        <h2 className="text-section-small md:text-section mb-xl">Questions we get a lot</h2>
        {questions.length === 0 ? (
          <p role="status" className="bg-bg rounded-panel-sm text-site-body text-text-secondary p-xxl font-semibold">
            No answer matches “{query.trim()}”. Message us and a person will reply.
          </p>
        ) : (
          <FaqList items={questions} />
        )}
      </section>
    </>
  );
}
