export const ITEM_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
/** Matches the upload limit; checked before sending so a too-big photo is caught early. */
export const ITEM_PHOTO_MAX_BYTES = 2.5 * 1024 * 1024;

/** Why this file can't be a new dish's or product's photo, or null when it can. */
export function itemPhotoProblem(file: { type: string; size: number } | null | undefined): string | null {
  if (!file || file.size === 0) return "Choose a photo first.";
  if (!ITEM_PHOTO_TYPES.includes(file.type)) return "Use a JPG, PNG or WebP photo.";
  if (file.size > ITEM_PHOTO_MAX_BYTES) return "That photo is too large. Try a smaller one.";
  return null;
}
