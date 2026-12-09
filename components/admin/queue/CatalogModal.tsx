"use client";

import { useEffect, useState } from "react";

import { catalogItems } from "@/app/(admin)/admin/queue-actions";
import { CatalogRow } from "@/components/admin/queue/CatalogRow";
import type { Schemas } from "@/lib/api/types";

const PAGE_SIZE = 25;

/** The full list of a business's dishes or products, loaded a page at a time
 *  ("Load more"). Closes on Esc, the Close button, or a click outside. */
export function CatalogModal({
  kind,
  id,
  title,
  total,
  onClose,
}: {
  kind: "kitchens" | "stores";
  id: string;
  title: string;
  total: number;
  onClose: () => void;
}) {
  const [items, setItems] = useState<Schemas["AdminCatalogItemDto"][]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadNext(next: number) {
    setLoading(true);
    setError(null);
    const result = await catalogItems(kind, id, next, PAGE_SIZE);
    setLoading(false);
    if (!result.ok) {
      setError(result.error || "Couldn't load the list. Try again.");
      return;
    }
    setItems((current) => [...current, ...result.page.items]);
    setPage(next);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first page loads when the modal opens
    void loadNext(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on open
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const more = items.length < total;

  return (
    <div data-anim="fade" className="bg-scrim fixed inset-0 z-50 grid place-items-center p-lg" onClick={onClose}>
      <div
        role="dialog"
        aria-label={title}
        className="bg-ops-surface flex max-h-[85vh] w-[min(560px,100%)] flex-col gap-3 rounded-[20px] p-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[14px] font-semibold">
            {title} ({total})
          </span>
          <button type="button" onClick={onClose} className="text-text/62 text-[13px] font-semibold">
            Close
          </button>
        </div>
        <ul className="flex flex-col gap-2.5 overflow-y-auto">
          {items.map((item) => (
            <CatalogRow key={item.id} kind={kind} ownerId={id} item={item} />
          ))}
        </ul>
        {error && <p className="text-danger text-[12.5px]">{error}</p>}
        {loading && <p className="text-text/62 text-[12.5px]">Loading…</p>}
        {!loading && more && (
          <button
            type="button"
            onClick={() => loadNext(page + 1)}
            className="text-accent-text self-start text-[12.5px] font-semibold"
          >
            Load more ({total - items.length} left)
          </button>
        )}
      </div>
    </div>
  );
}
