"use client";

import { useState } from "react";
import { addressAt } from "@/app/(order)/actions";
import { cn } from "@/lib/cn";
import { say, setDelivery, useOrderState } from "@/lib/order/store";
import { Icon } from "./icons";

/**
 * A plain GET form, so it still works before the page's JavaScript arrives.
 * Once it has, every keystroke is saved as the delivery landmark, so checkout
 * already has it however the visitor leaves this page. Landmarks are valid
 * input; never require a map pin.
 */
export function AddressForm({ action = "/kitchens", className }: { action?: string; className?: string }) {
  const { landmark } = useOrderState();
  const [locating, setLocating] = useState(false);

  // Reverse-geocodes through the same endpoint checkout uses, so a tap fills
  // the field with real words, and still degrades to typing.
  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      say("This browser can't share its location. Type it instead.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const result = await addressAt(pos.coords.latitude, pos.coords.longitude);
        setLocating(false);
        if (result.ok && result.address) {
          setDelivery({ landmark: result.address });
          say("Using your location");
        } else {
          say(result.ok ? "Couldn't name that spot — type it instead." : result.error);
        }
      },
      () => {
        setLocating(false);
        say("No problem — type your landmark instead");
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
  }

  return (
    <form
      action={action}
      method="get"
      data-theme="light"
      className={cn(
        "bg-bg text-text rounded-sheet sm:rounded-pill gap-sm p-xs flex max-w-[560px] flex-wrap items-center",
        className,
      )}
    >
      <label className="gap-sm pl-md flex min-w-0 flex-[1_1_220px] items-center">
        <Icon name="pin" className="text-text-secondary" />
        <span className="sr-only">Delivery address</span>
        <input
          name="address"
          required
          autoComplete="street-address"
          placeholder="Street, area or landmark"
          value={landmark}
          onChange={(e) => setDelivery({ landmark: e.target.value })}
          className="text-site-body placeholder:text-text-secondary py-md min-w-0 flex-1 truncate bg-transparent outline-none"
        />
        <button
          type="button"
          onClick={useMyLocation}
          disabled={locating}
          aria-label="Use my current location"
          title="Use my current location"
          className="text-text-secondary hover:text-text hover:bg-surface-raised grid size-9 flex-none place-items-center rounded-full disabled:opacity-50"
        >
          {locating ? (
            <span className="border-text-tertiary border-t-text size-[16px] animate-spin rounded-full border-2" />
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden className="size-[18px] fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              <circle cx="12" cy="12" r="7" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          )}
        </button>
      </label>
      <button type="submit" className="bg-accent text-on-accent rounded-pill text-site-button px-xl py-md grow sm:grow-0">
        See what&rsquo;s near me
      </button>
    </form>
  );
}
