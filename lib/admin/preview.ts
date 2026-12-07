import { formatKobo, nairaToKobo } from "@/lib/money";

/** How many dishes or products the approval panel shows before "View all". */
export const PREVIEW_PAGE_SIZE = 6;

/** Half the width/height of the map's bounding box, in degrees (about 400 m). */
const MAP_SPAN = 0.0035;

/** True only when both coordinates are real numbers. 0 is a valid coordinate. */
export function hasPin(lat: number | null | undefined, lng: number | null | undefined): lat is number {
  return typeof lat === "number" && Number.isFinite(lat) && typeof lng === "number" && Number.isFinite(lng);
}

/** An OpenStreetMap embed centred on the point, with a marker. No API key. */
export function osmEmbedUrl(lat: number, lng: number): string {
  const bbox = [lng - MAP_SPAN, lat - MAP_SPAN, lng + MAP_SPAN, lat + MAP_SPAN].join(",");
  const params = new URLSearchParams({ bbox, layer: "mapnik", marker: `${lat},${lng}` });
  return `https://www.openstreetmap.org/export/embed.html?${params.toString()}`;
}

export function googleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

/** karrigo-be sends whole naira; this app formats kobo. */
export function priceLabel(naira: number): string {
  return formatKobo(nairaToKobo(naira));
}
