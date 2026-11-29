import { ratingLabel } from "@/lib/ratings";

/** "★ 4.6 (12)" under a dish or product name, or "New" until it has a few ratings. */
export function DishRating({ avg, count }: { avg: number; count: number }) {
  const label = ratingLabel(avg, count);
  if (label.kind === "none") return null;
  return (
    <div className="text-site-label text-text-secondary mt-xs font-semibold">
      {label.kind === "new" ? "New" : `★ ${label.text}`}
    </div>
  );
}
