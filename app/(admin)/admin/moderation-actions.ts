"use server";

import { revalidatePath } from "next/cache";

import { ApiError, api, type Schemas } from "@/lib/api/client";
import { requireAdmin, requireSuperAdmin } from "@/lib/admin/session";
import { nairaToKobo } from "@/lib/money";

import type { ActionResult } from "./queue-actions";

function fail(error: unknown): ActionResult {
  if (error instanceof ApiError || error instanceof Error) return { ok: false, error: error.message };
  return { ok: false, error: "That didn't go through. Try again." };
}

async function attempt(work: () => Promise<string>): Promise<ActionResult> {
  try {
    await requireAdmin();
    const message = await work();
    revalidatePath("/admin", "layout");
    return { ok: true, message };
  } catch (error) {
    return fail(error);
  }
}

/* -------------------------------------------------------------- verified */

/** Sets or clears the "verified" label on a kitchen or store. Super admin only:
 *  the backend refuses a moderator too (403), so this is the second lock. The
 *  label is independent of status, and repeating the current state is a no-op. */
export async function setVerified(kind: "kitchens" | "stores", id: string, verified: boolean): Promise<ActionResult> {
  try {
    await requireSuperAdmin();
    await api(`/admin/${kind}/${encodeURIComponent(id)}/verified`, {
      method: "PATCH",
      scope: "admin",
      body: { verified },
    });
    revalidatePath("/admin", "layout");
    const noun = kind === "kitchens" ? "Kitchen" : "Store";
    return { ok: true, message: verified ? `${noun} verified` : `${noun} verification removed` };
  } catch (error) {
    return fail(error);
  }
}

/* ------------------------------------------------------------ photos */

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const IMAGE_MAX_BYTES = 8 * 1024 * 1024;

/** Reads the one image out of an upload form, or says what is wrong with it.
 *  The backend checks the type and size again; this just says so kindly. */
function imageFrom(form: FormData): { ok: true; file: File } | { ok: false; error: string } {
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose an image first." };
  if (!IMAGE_TYPES.includes(file.type)) return { ok: false, error: "Use a JPG, PNG or WebP image." };
  if (file.size > IMAGE_MAX_BYTES) return { ok: false, error: "That image is too large (8 MB at most)." };
  return { ok: true, file };
}

type ImageResult = { ok: true; message: string; imageUrl: string } | { ok: false; error: string };

/** Replaces a kitchen's or store's storefront image on its owner's behalf.
 *  Any admin role may do it; the backend records who changed it. Returns the
 *  new public URL so the preview updates without a reload. */
export async function setHeroImage(kind: "kitchens" | "stores", id: string, form: FormData): Promise<ImageResult> {
  try {
    await requireAdmin();
    const image = imageFrom(form);
    if (!image.ok) return image;
    const body = new FormData();
    body.set("file", image.file, image.file.name || "hero.jpg");
    const updated = await api<{ heroImageUrl: string | null }>(`/admin/${kind}/${encodeURIComponent(id)}/hero-image`, {
      method: "POST",
      scope: "admin",
      body,
    });
    revalidatePath("/admin", "layout");
    return {
      ok: true,
      message: kind === "kitchens" ? "Kitchen image updated" : "Store image updated",
      imageUrl: updated.heroImageUrl ?? "",
    };
  } catch (error) {
    const result = fail(error);
    return { ok: false, error: result.ok ? "" : result.error };
  }
}

/** Replaces one dish's (kitchen) or product's (store) photo on the owner's behalf.
 *  The backend looks the item up inside that kitchen or store, so a mismatched id fails. */
export async function setItemImage(
  kind: "kitchens" | "stores",
  ownerId: string,
  itemId: string,
  form: FormData,
): Promise<ImageResult> {
  try {
    await requireAdmin();
    const image = imageFrom(form);
    if (!image.ok) return image;
    const body = new FormData();
    body.set("file", image.file, image.file.name || "photo.jpg");
    const segment = kind === "kitchens" ? "items" : "products";
    const updated = await api<{ imageUrl: string }>(
      `/admin/${kind}/${encodeURIComponent(ownerId)}/${segment}/${encodeURIComponent(itemId)}/image`,
      { method: "POST", scope: "admin", body },
    );
    revalidatePath("/admin", "layout");
    return { ok: true, message: kind === "kitchens" ? "Dish photo updated" : "Product photo updated", imageUrl: updated.imageUrl };
  } catch (error) {
    const result = fail(error);
    return { ok: false, error: result.ok ? "" : result.error };
  }
}

/* ------------------------------------------------------- flagged products */

export type KitchenProduct = { id: string; name: string; section: string; priceKobo: number; unit: string };

/** The products customers can currently see in a kitchen — the ones that can
 *  still be flagged. Ops has no menu endpoint of its own, so this reads the
 *  public menu (an already-flagged product is hidden there, and is on the
 *  Flagged page instead). */
export async function kitchenProducts(
  kitchenId: string,
): Promise<{ ok: true; products: KitchenProduct[] } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    const kitchen = await api<Schemas["AdminKitchenDetailDto"]>(`/admin/kitchens/${encodeURIComponent(kitchenId)}`, {
      scope: "admin",
    });
    const menu = await api<Schemas["KitchenWithMenuResponseDto"]>(`/kitchens/${encodeURIComponent(kitchen.slug)}`);
    return {
      ok: true,
      products: menu.sections.flatMap((s) =>
        s.items.map((i) => ({
          id: i.id,
          name: i.name,
          section: s.label,
          priceKobo: nairaToKobo(i.priceNaira),
          unit: i.unit ?? "",
        })),
      ),
    };
  } catch (error) {
    const result = fail(error);
    return { ok: false, error: result.ok ? "" : result.error };
  }
}

/** A store's products that can still be flagged. Read from the admin list (every
 *  status, not just live stores), a hundred at a time, leaving out ones already
 *  flagged: those are on the Flagged page, and flagging one again is refused. */
export async function storeProducts(
  storeId: string,
): Promise<{ ok: true; products: KitchenProduct[] } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    const pageSize = 100;
    const products: KitchenProduct[] = [];
    let seen = 0;
    for (let page = 1; ; page++) {
      const result = await api<Schemas["AdminCatalogPageDto"]>(`/admin/stores/${encodeURIComponent(storeId)}/products`, {
        scope: "admin",
        query: { page, pageSize },
      });
      for (const item of result.items) {
        if (item.isFlagged) continue;
        products.push({
          id: item.id,
          name: item.name,
          section: item.sectionName ?? "",
          priceKobo: nairaToKobo(item.priceNaira),
          unit: item.unit ?? "",
        });
      }
      seen += result.items.length;
      if (seen >= result.total || result.items.length === 0) break;
    }
    return { ok: true, products };
  } catch (error) {
    const result = fail(error);
    return { ok: false, error: result.ok ? "" : result.error };
  }
}

/** Hides a store product from customers until the flag is cleared; the owner sees the note. */
export async function flagStoreProduct(id: string, note: string): Promise<ActionResult> {
  return attempt(async () => {
    if (!note.trim()) throw new Error("Add a note — the store's owner sees it.");
    await api(`/admin/store-products/${encodeURIComponent(id)}/flag`, {
      method: "POST",
      scope: "admin",
      body: { note: note.trim() },
    });
    return "Product flagged · hidden from customers";
  });
}

export async function flagProduct(id: string, note: string): Promise<ActionResult> {
  return attempt(async () => {
    if (!note.trim()) throw new Error("Add a note — the kitchen's owner sees it.");
    await api(`/admin/menu-items/${encodeURIComponent(id)}/flag`, {
      method: "POST",
      scope: "admin",
      body: { note: note.trim() },
    });
    return "Product flagged · hidden from customers";
  });
}

export async function clearProductFlag(id: string): Promise<ActionResult> {
  return attempt(async () => {
    await api(`/admin/menu-items/${encodeURIComponent(id)}/flag`, { method: "DELETE", scope: "admin" });
    return "Flag cleared · product is back on sale";
  });
}

/** Answers an appeal against a flag without clearing it. The owner sees the answer and may appeal again. */
export async function declineProductAppeal(id: string, response: string): Promise<ActionResult> {
  return attempt(async () => {
    if (!response.trim()) throw new Error("Write an answer — the owner reads it.");
    await api(`/admin/menu-items/${encodeURIComponent(id)}/appeal/decline`, {
      method: "POST",
      scope: "admin",
      body: { response: response.trim() },
    });
    return "Answer sent · the owner can appeal again";
  });
}

/* ------------------------------------------------------- store products */

export async function clearStoreProductFlag(id: string): Promise<ActionResult> {
  return attempt(async () => {
    await api(`/admin/store-products/${encodeURIComponent(id)}/flag`, { method: "DELETE", scope: "admin" });
    return "Flag cleared · product is back on sale";
  });
}

export async function declineStoreProductAppeal(id: string, response: string): Promise<ActionResult> {
  return attempt(async () => {
    if (!response.trim()) throw new Error("Write an answer — the owner reads it.");
    await api(`/admin/store-products/${encodeURIComponent(id)}/appeal/decline`, {
      method: "POST",
      scope: "admin",
      body: { response: response.trim() },
    });
    return "Answer sent · the owner can appeal again";
  });
}

/* ----------------------------------------------------------------- areas */

export async function createArea(input: { name: string }): Promise<ActionResult> {
  return attempt(async () => {
    const name = input.name.trim();
    if (name.length < 2) throw new Error("Give the area a name of at least two letters.");
    const area = await api<Schemas["AdminAreaResponseDto"]>("/admin/areas", {
      method: "POST",
      scope: "admin",
      body: { name },
    });
    return `${area.name} added`;
  });
}

export async function renameArea(id: string, name: string): Promise<ActionResult> {
  return attempt(async () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) throw new Error("Give the area a name of at least two letters.");
    await api(`/admin/areas/${encodeURIComponent(id)}`, { method: "PATCH", scope: "admin", body: { name: trimmed } });
    return "Area renamed";
  });
}

export async function setAreaActive(id: string, isActive: boolean): Promise<ActionResult> {
  return attempt(async () => {
    await api(`/admin/areas/${encodeURIComponent(id)}`, { method: "PATCH", scope: "admin", body: { isActive } });
    return isActive ? "Area is back on the list" : "Area archived · customers no longer see it";
  });
}
