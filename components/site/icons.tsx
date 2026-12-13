import { cn } from "@/lib/cn";

/** The Verified shield: a lime fill carrying an ink tick. */
export function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-[18px] shrink-0", className)}>
      <path d="M12 2.5l7.5 2.8v5.9c0 4.9-3.2 9-7.5 10.6-4.3-1.6-7.5-5.7-7.5-10.6V5.3z" className="fill-accent" />
      <path d="M8.4 12.1l2.5 2.5 4.8-5.2" className="stroke-on-accent fill-none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PATHS = {
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  bag: "M4 7h16v13H4zM8 7V5a4 4 0 0 1 8 0v2M9 13l2 2 4-4",
  chat: "M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.9-3.9",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  arrow: "M5 12h14M13 6l6 6-6 6",
} as const;

export function Icon({ name, className }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("size-[18px] shrink-0 fill-none stroke-current", className)}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
