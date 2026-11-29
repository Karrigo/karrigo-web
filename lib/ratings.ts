/** Fewer ratings than this is not a signal yet: show "New" instead of an average. */
export const MIN_RATINGS_TO_SHOW = 3;

export type RatingLabel = { kind: "new" } | { kind: "rated"; text: string } | { kind: "none" };

/** What to show next to a dish or product: "New", or "4.6 (12)"; `none` when the data is not there at all. */
export function ratingLabel(avg: number, count: number): RatingLabel {
  if (!Number.isFinite(avg) || !Number.isFinite(count)) return { kind: "none" };
  if (count < MIN_RATINGS_TO_SHOW) return { kind: "new" };
  const rounded = Math.round(avg * 10) / 10;
  return { kind: "rated", text: `${rounded.toFixed(1)} (${count})` };
}
