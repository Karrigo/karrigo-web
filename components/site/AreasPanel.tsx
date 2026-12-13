import Link from "next/link";

import { Screen } from "@/components/ui/Screen";
import { cn } from "@/lib/cn";
import { listAreaNames } from "@/lib/shop/areas";

/** The design's loose scatter of fills and tilts, repeated down the list. */
const PILLS = [
  "bg-accent text-on-accent -rotate-3",
  "bg-knob text-on-accent",
  "border-[1.5px] border-text/28 text-text rotate-2",
  "bg-knob text-on-accent rotate-1",
  "bg-accent-warm text-on-accent -rotate-2",
  "border-[1.5px] border-text/28 text-text",
  "bg-accent text-on-accent rotate-3",
];

/** Where Karrigo delivers: the areas ops keeps, counted and listed. */
export async function AreasPanel() {
  const areas = await listAreaNames();

  return (
    <Screen
      mode="dark"
      className="rounded-panel-lg p-xxl md:p-pad-panel gap-xxl md:gap-gap-wide relative grid grid-cols-1 items-center overflow-hidden lg:grid-cols-2"
    >
      <div
        aria-hidden
        className="border-accent-warm/30 pointer-events-none absolute right-[-140px] bottom-[-200px] size-[480px] rounded-full border-[1.5px]"
      />
      <div className="gap-lg relative flex min-w-0 items-end">
        <div aria-hidden className="text-accent-text text-big-number-small lg:text-big-number">
          {areas.length}
        </div>
        <div className="pb-xs min-w-0">
          <h2 className="text-panel-small md:text-card-title text-balance">Where Karrigo delivers</h2>
          <p className="text-site-body text-text/66 mt-md max-w-[30ch] text-pretty">
            Food and groceries across these parts of Makurdi. More areas soon.
          </p>
        </div>
      </div>

      <div className="gap-sm relative flex min-w-0 flex-wrap">
        {areas.map((name, i) => (
          <span key={name} className={cn("rounded-pill px-xl py-md text-site-title font-bold", PILLS[i % PILLS.length])}>
            {name}
          </span>
        ))}
        <p className="text-site-answer text-text/60 mt-sm w-full">
          Some stores deliver to fewer areas because of bulky orders. You&rsquo;ll see this before you check out.
        </p>
        <p className="text-site-answer text-text/60 w-full">
          Not covered yet?{" "}
          <Link href="/help#area-request" className="text-accent-text font-bold underline">
            Tell us where you are
          </Link>{" "}
          and we&rsquo;ll let you know when we arrive.
        </p>
      </div>
    </Screen>
  );
}
