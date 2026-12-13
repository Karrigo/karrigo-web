"use client";

import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/cn";
import { AddressForm } from "./AddressForm";

const sides = [
  { id: "food", label: "Food", action: "/kitchens" },
  { id: "groceries", label: "Groceries", action: "/stores" },
] as const;

/** The address field and the Food | Groceries switch, which decides where
 *  the field takes you. */
export function HeroSearch() {
  const [side, setSide] = useState<(typeof sides)[number]>(sides[0]);

  return (
    <>
      <AddressForm action={side.action} />
      <div className="gap-md flex flex-wrap items-center">
        <div role="group" aria-label="What are you ordering?" className="bg-text/8 border-text/12 rounded-pill p-xs inline-flex border">
          {sides.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={side.id === s.id}
              onClick={() => setSide(s)}
              className={cn(
                "rounded-pill text-site-button px-xl py-sm transition-colors duration-(--duration-fast)",
                side.id === s.id ? "bg-accent text-on-accent" : "text-text/75",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="text-site-label text-text/66">
          {side.id === "food" ? (
            "No street address? A landmark works."
          ) : (
            <>
              Provision shops near you.{" "}
              <Link href="/stores" className="text-accent-text font-bold underline">
                See the stores
              </Link>
            </>
          )}
        </span>
      </div>
    </>
  );
}
