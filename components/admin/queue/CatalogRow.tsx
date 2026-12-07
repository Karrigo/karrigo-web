import { priceLabel } from "@/lib/admin/preview";
import type { Schemas } from "@/lib/api/types";

/** One dish or product: photo (or an initial when it has none), name, price. */
export function CatalogRow({ item }: { item: Schemas["AdminCatalogItemDto"] }) {
  return (
    <li className="flex items-center gap-3">
      <span className="bg-text/6 text-text/62 grid size-11 flex-none place-items-center overflow-hidden rounded-xl text-[15px] font-semibold">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- already a public CDN URL
          <img src={item.imageUrl} alt={item.name} className="size-full object-cover" />
        ) : (
          item.name.slice(0, 1).toUpperCase()
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[13.5px] font-semibold">{item.name}</span>
        <span className="text-text/62 truncate text-[12px]">
          {[item.sectionName, item.unit].filter(Boolean).join(" · ") || "—"}
        </span>
      </span>
      <span className="flex flex-none flex-col items-end">
        <span className="text-[13px] font-semibold">{priceLabel(item.priceNaira)}</span>
        {item.isSoldOut && <span className="text-danger text-[11px] font-semibold">Sold out</span>}
      </span>
    </li>
  );
}
