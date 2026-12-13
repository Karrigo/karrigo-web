import type { ShopKitchen } from "./types";

/** "20:00" -> "8pm", "08:30" -> "8:30am". */
export function clockTime(hhmm: string): string | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!match) return null;
  const hour = Number(match[1]) % 24;
  const minutes = match[2] === "00" ? "" : `:${match[2]}`;
  return `${hour % 12 || 12}${minutes}${hour < 12 ? "am" : "pm"}`;
}

/** The pill on a card: whether the place is taking orders, and until or from
 *  when, as far as its published hours say. */
export function statusLabel(place: Pick<ShopKitchen, "open" | "closesAt" | "opensNext">): string {
  if (place.open) {
    const closes = place.closesAt ? clockTime(place.closesAt) : null;
    return closes ? `Open · till ${closes}` : "Open now";
  }
  const next = place.opensNext;
  const opens = next ? clockTime(next.time) : null;
  if (!next || !opens || next.daysAhead > 1) return "Closed";
  return `Closed · opens ${opens}${next.daysAhead === 1 ? " tomorrow" : ""}`;
}
