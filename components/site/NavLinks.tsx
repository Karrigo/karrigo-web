"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { cn } from "@/lib/cn";
import { Icon } from "./icons";

const links = [
  { href: "/kitchens", label: "Kitchens" },
  { href: "/stores", label: "Stores" },
  { href: "/areas", label: "Areas" },
  { href: "/partners", label: "Partner with Karrigo" },
  { href: "/help", label: "Help" },
];

/** The nav's links: a row on wide screens, a Menu button and a drop-down below
 *  the `nav` breakpoint. The drop-down closes on any link, the one for the page
 *  you are already on included. */
export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="nav:flex mx-auto hidden items-center">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={cn(
              "text-nav-link rounded-pill hover:bg-text/10 px-md py-sm transition-colors duration-(--duration-fast)",
              pathname === link.href ? "text-accent-text" : "text-text/80 hover:text-text",
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((v) => !v)}
        className="nav:hidden bg-accent text-on-accent rounded-pill text-site-button gap-sm order-last inline-flex items-center px-lg py-sm"
      >
        <Icon name={open ? "close" : "menu"} />
        Menu
      </button>

      {open && (
        <div
          id="site-menu"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="nav:hidden bg-bg border-text/16 rounded-panel-xs border p-sm mt-sm absolute top-full right-0 left-0 z-30 flex flex-col shadow-card"
        >
          {[...links, { href: "/kitchens", label: "Order now" }].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-site-question text-text hover:bg-text/10 rounded-field px-lg py-md"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
