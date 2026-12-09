"use client";

import { useState } from "react";

import { setItemImage } from "@/app/(admin)/admin/moderation-actions";
import { priceLabel } from "@/lib/admin/preview";
import type { Schemas } from "@/lib/api/types";
import { shrinkImage } from "@/lib/shrink-image";

/** One dish or product: photo (or an initial when it has none), name, price,
 *  and a way for ops to add or replace the photo for the owner. */
export function CatalogRow({
  kind,
  ownerId,
  item,
}: {
  kind: "kitchens" | "stores";
  /** The kitchen or store this item belongs to. */
  ownerId: string;
  item: Schemas["AdminCatalogItemDto"];
}) {
  const [image, setImage] = useState(item.imageUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function replace(file: File) {
    setBusy(true);
    setError(null);
    const form = new FormData();
    form.set("file", await shrinkImage(file));
    const result = await setItemImage(kind, ownerId, item.id, form);
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setImage(result.imageUrl);
  }

  return (
    <li className="flex items-center gap-3">
      <span className="bg-text/6 text-text/62 grid size-11 flex-none place-items-center overflow-hidden rounded-xl text-[15px] font-semibold">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- already a public CDN URL
          <img src={image} alt={item.name} className="size-full object-cover" />
        ) : (
          item.name.slice(0, 1).toUpperCase()
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[13.5px] font-semibold">{item.name}</span>
        <span className="text-text/62 truncate text-[12px]">
          {[item.sectionName, item.unit].filter(Boolean).join(" · ") || "—"}
        </span>
        <label
          className={`text-accent-text w-fit cursor-pointer text-[12px] font-semibold ${busy ? "pointer-events-none opacity-40" : ""}`}
        >
          {busy ? "Uploading…" : image ? "Replace photo" : "Add photo"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void replace(file);
            }}
          />
        </label>
        {error && <span className="text-danger text-[11.5px]">{error}</span>}
      </span>
      <span className="flex flex-none flex-col items-end">
        <span className="text-[13px] font-semibold">{priceLabel(item.priceNaira)}</span>
        {item.isSoldOut && <span className="text-danger text-[11px] font-semibold">Sold out</span>}
      </span>
    </li>
  );
}
