import Link from "next/link";

import { Screen } from "@/components/ui/Screen";
import { supportLink } from "@/lib/contact";
import { Icon } from "./icons";
import { Logo } from "./Logo";

const columns = [
  {
    heading: "Order",
    links: [
      { href: "/kitchens", label: "Kitchens" },
      { href: "/stores", label: "Stores" },
      { href: "/areas", label: "Areas we cover" },
      { href: "/help", label: "Help" },
    ],
  },
  {
    heading: "Partner",
    links: [
      { href: "/partners/kitchen", label: "List your kitchen" },
      { href: "/partners/store", label: "Register your store" },
      { href: "/partners/rider", label: "Ride with us" },
      { href: "/partners#login", label: "Partner log in" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/help#refunds", label: "Refunds" },
      { href: "/credits", label: "Photo credits" },
    ],
  },
];

export function SiteFooter() {
  const support = supportLink();

  return (
    <footer className="mt-auto w-full pt-section-sm">
      <Screen mode="dark" className="rounded-t-panel-lg mx-auto max-w-page">
        <div className="px-xxl md:px-pad-card pt-pad-card pb-xxl">
          <div className="gap-xxl grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div className="col-span-2 md:col-span-1">
              <Logo mode="dark" />
              <p className="text-site-answer text-text/75 mt-lg max-w-[32ch]">
                Food and groceries from around Makurdi.
              </p>
              {support && (
                <a
                  href={support.href}
                  className="bg-accent text-on-accent rounded-pill text-site-button gap-sm mt-lg inline-flex items-center px-lg py-sm"
                >
                  <Icon name="chat" />
                  {support.label}
                </a>
              )}
            </div>

            {columns.map((column) => (
              <div key={column.heading}>
                <h2 className="text-eyebrow text-accent-text tracking-[0.08em] uppercase">{column.heading}</h2>
                <ul className="mt-lg gap-md flex flex-col">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-site-answer text-text/75 hover:text-accent-text transition-colors duration-(--duration-fast)"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-site-label text-text/50 border-text/10 mt-pad-card border-t pt-lg">
            © {new Date().getFullYear()} Karrigo. Makurdi, Benue State, Nigeria.
          </p>
        </div>
      </Screen>
    </footer>
  );
}
