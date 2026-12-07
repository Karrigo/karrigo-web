import { describe, expect, test } from "bun:test";
import { PREVIEW_PAGE_SIZE, googleMapsUrl, hasPin, osmEmbedUrl, priceLabel } from "./preview";

describe("approval preview helpers", () => {
  test("googleMapsUrl_points_at_the_coordinates", () => {
    expect(googleMapsUrl(7.73, 8.52)).toBe("https://www.google.com/maps?q=7.73,8.52");
  });

  test("osmEmbedUrl_is_an_openstreetmap_embed_with_a_marker_on_the_point", () => {
    const url = osmEmbedUrl(7.73, 8.52);
    expect(url.startsWith("https://www.openstreetmap.org/export/embed.html?")).toBe(true);
    expect(url).toContain("marker=7.73%2C8.52");
    const bbox = new URL(url).searchParams.get("bbox")!.split(",").map(Number);
    // west, south, east, north: the pin sits inside the box
    expect(bbox[0]).toBeLessThan(8.52);
    expect(bbox[2]).toBeGreaterThan(8.52);
    expect(bbox[1]).toBeLessThan(7.73);
    expect(bbox[3]).toBeGreaterThan(7.73);
  });

  test("hasPin_needs_two_finite_numbers", () => {
    expect(hasPin(7.7, 8.5)).toBe(true);
    expect(hasPin(0, 0)).toBe(true);
    expect(hasPin(null, 8.5)).toBe(false);
    expect(hasPin(7.7, undefined)).toBe(false);
    expect(hasPin(Number.NaN, 8.5)).toBe(false);
  });

  test("priceLabel_formats_whole_naira", () => {
    expect(priceLabel(2500)).toBe("₦2,500");
  });

  test("the_panel_shows_a_handful_of_six", () => {
    expect(PREVIEW_PAGE_SIZE).toBe(6);
  });
});
