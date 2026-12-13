import Image from "next/image";

import { cn } from "@/lib/cn";

const items = [
  { name: "Pounded yam & egusi", image: "/web/poundo.webp" },
  { name: "Indomie, carton", image: "/groceries/cutout/indomiecarton.webp", tint: "bg-tint-warm" },
  { name: "Jollof & chicken", image: "/web/jollof-chicken.webp" },
  { name: "Peak Milk tin", image: "/groceries/cutout/tinpeakmilk.webp", tint: "bg-tint-cool" },
  { name: "Grilled chicken", image: "/web/barbeque.webp" },
  { name: "Golden Penny spaghetti", image: "/groceries/cutout/gpspaghetti.webp", tint: "bg-tint-sun" },
  { name: "Peppered beef", image: "/web/meat.webp" },
  { name: "Milo", image: "/groceries/cutout/milo.webp", tint: "bg-tint-cool" },
];

/** A scrolling strip of dishes and grocery packs, in CSS alone. The list is
 *  drawn three times so the `rail` keyframe loops with no seam; only the first
 *  copy is read out. Reduced motion stops it (globals.css). */
export function FoodRail() {
  return (
    <section aria-label="Food and groceries on Karrigo" className="pt-xxl md:pt-gap-wide overflow-hidden">
      <div className="rail flex w-max">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="gap-lg pr-lg flex">
            {items.map((item) => (
              <li key={item.name} className="w-[212px] shrink-0">
                <div className={cn("rounded-panel-xs relative h-[138px] overflow-hidden", item.tint)}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="212px"
                    className={item.tint ? "p-md object-contain" : "object-cover"}
                  />
                </div>
                <div className="text-site-question px-xs pt-md">{item.name}</div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
