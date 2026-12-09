"use client";

import { useEffect, useState } from "react";

import { setHeroImage } from "@/app/(admin)/admin/moderation-actions";
import { approvalPreview, catalogItems } from "@/app/(admin)/admin/queue-actions";
import { CatalogModal } from "@/components/admin/queue/CatalogModal";
import { CatalogRow } from "@/components/admin/queue/CatalogRow";
import { Eyebrow } from "@/components/admin/ui";
import { PREVIEW_PAGE_SIZE, googleMapsUrl, hasPin, osmEmbedUrl } from "@/lib/admin/preview";
import type { Schemas } from "@/lib/api/types";
import { shrinkImage } from "@/lib/shrink-image";

type Loaded = {
  id: string;
  hero: string | null;
  owner: string | null;
  lat: number | null;
  lng: number | null;
  items: Schemas["AdminCatalogItemDto"][];
  total: number;
  /** The dish list failed to load; the images and map still show. */
  listError: string | null;
};

/** What ops is about to approve: the storefront image, the owner's photo, the
 *  pin on a map, and the first few dishes or products, with a way to see all. */
export function ApprovalPreview({
  kind,
  id,
  title,
  onOpenImage,
}: {
  kind: "kitchens" | "stores";
  id: string;
  title: string;
  onOpenImage: (title: string, url: string) => void;
}) {
  const [state, setState] = useState<Loaded | { id: string; error: string } | null>(null);
  const [all, setAll] = useState(false);
  /** Which business's photos are revealed. Hidden until asked for, and again for the next one opened. */
  const [photosFor, setPhotosFor] = useState<string | null>(null);
  const noun = kind === "kitchens" ? "Dishes" : "Products";
  const [replacing, setReplacing] = useState(false);
  const [replaceError, setReplaceError] = useState<string | null>(null);

  /** Ops replaces the storefront image for the owner: shrink it here, send it, show the new one. */
  async function replaceHero(file: File) {
    setReplacing(true);
    setReplaceError(null);
    const form = new FormData();
    form.set("file", await shrinkImage(file));
    const result = await setHeroImage(kind, id, form);
    setReplacing(false);
    if (!result.ok) {
      setReplaceError(result.error);
      return;
    }
    setState((prev) => (prev && "hero" in prev && prev.id === id ? { ...prev, hero: result.imageUrl || null } : prev));
  }

  useEffect(() => {
    let cancelled = false;
    Promise.all([approvalPreview(kind, id), catalogItems(kind, id, 1, PREVIEW_PAGE_SIZE)]).then(([preview, list]) => {
      if (cancelled) return;
      if (!preview.ok) {
        setState({ id, error: preview.error || "Couldn't load the preview." });
        return;
      }
      setState({
        id,
        hero: preview.heroImageUrl,
        owner: preview.ownerPhotoUrl,
        lat: preview.lat,
        lng: preview.lng,
        items: list.ok ? list.page.items : [],
        total: list.ok ? list.page.total : 0,
        listError: list.ok ? null : list.error || "Couldn't load the list.",
      });
    });
    return () => {
      cancelled = true;
    };
  }, [kind, id]);

  const current = state?.id === id ? state : null;
  if (!current) return <Block>{<p className="text-text/62 text-[12.5px]">Loading preview…</p>}</Block>;
  if ("error" in current) return <Block>{<p className="text-danger text-[12.5px]">{current.error}</p>}</Block>;

  return (
    <Block>
      <div className="flex items-center justify-between gap-3">
        <Eyebrow className="text-[10.5px]">What you are approving</Eyebrow>
        <button
          type="button"
          aria-expanded={photosFor === id}
          onClick={() => setPhotosFor(photosFor === id ? null : id)}
          className="border-text/12 text-accent-text inline-flex flex-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold"
        >
          <EyeIcon off={photosFor === id} />
          {photosFor === id ? "Hide photos" : "Show photos"}
        </button>
      </div>
      {photosFor === id && (
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <ImageTile label="Storefront image" url={current.hero} title={title} onOpen={onOpenImage} />
          <ImageTile label="Owner's photo" url={current.owner} title={title} onOpen={onOpenImage} />
        </div>
      )}
      {photosFor === id && (
        <div className="mt-2 flex flex-col gap-1">
          <label
            className={`border-text/12 text-accent-text inline-flex w-fit cursor-pointer items-center rounded-full border px-3 py-1.5 text-[12px] font-semibold ${
              replacing ? "pointer-events-none opacity-40" : ""
            }`}
          >
            {replacing ? "Uploading…" : "Replace storefront image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={replacing}
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void replaceHero(file);
              }}
            />
          </label>
          {replaceError && <p className="text-danger text-[12px]">{replaceError}</p>}
        </div>
      )}

      <div className="mt-3">
        {hasPin(current.lat, current.lng) ? (
          <>
            <iframe
              title="Location map"
              src={osmEmbedUrl(current.lat, current.lng!)}
              loading="lazy"
              className="bg-text/6 h-40 w-full rounded-xl border-0"
            />
            <a
              href={googleMapsUrl(current.lat, current.lng!)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-text mt-1.5 inline-block text-[12px] font-semibold"
            >
              Open in Google Maps
            </a>
          </>
        ) : (
          <p className="bg-text/6 text-text/62 rounded-xl px-3 py-2.5 text-[12.5px]">Location not set</p>
        )}
      </div>

      <div className="mt-3">
        <span className="text-[12.5px] font-semibold">
          {noun}
          {current.listError ? "" : ` (${current.total})`}
        </span>
        {current.listError ? (
          <p className="text-danger mt-1.5 text-[12.5px]">{current.listError}</p>
        ) : current.total === 0 ? (
          <p className="text-text/62 mt-1.5 text-[12.5px]">{kind === "kitchens" ? "No dishes yet" : "No products yet"}</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2.5">
            {current.items.map((item) => (
              <CatalogRow key={item.id} kind={kind} ownerId={id} item={item} />
            ))}
          </ul>
        )}
        {current.total > PREVIEW_PAGE_SIZE && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="text-accent-text mt-2 text-[12.5px] font-semibold"
          >
            View all ({current.total})
          </button>
        )}
      </div>

      {all && <CatalogModal kind={kind} id={id} title={noun} total={current.total} onClose={() => setAll(false)} />}
    </Block>
  );
}

/** An eye, or a crossed-out eye when `off` (the photos are showing, click to hide). */
function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}

function Block({ children }: { children: React.ReactNode }) {
  return <div className="border-text/8 border-b px-[22px] py-lg">{children}</div>;
}

function ImageTile({
  label,
  url,
  title,
  onOpen,
}: {
  label: string;
  url: string | null;
  title: string;
  onOpen: (title: string, url: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-text/62 text-[11.5px]">{label}</span>
      {url ? (
        <button
          type="button"
          aria-label={`Open ${label.toLowerCase()}`}
          onClick={() => onOpen(`${label} · ${title}`, url)}
          className="bg-text/6 block aspect-[4/3] w-full overflow-hidden rounded-xl"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a short-lived signed URL; next/image would proxy and cache it. */}
          <img src={url} alt={label} className="size-full object-cover" />
        </button>
      ) : (
        <span className="bg-text/6 text-text/62 grid aspect-[4/3] w-full place-items-center rounded-xl text-[12.5px]">
          Not added
        </span>
      )}
    </div>
  );
}
