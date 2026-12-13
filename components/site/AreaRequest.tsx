"use client";

import { useState } from "react";

import { CONTACT, mailtoLink, whatsappLink } from "@/lib/contact";

/** "Not in our area yet?" — hands the landmark to WhatsApp or email, since
 *  there is no waiting list on the backend to post it to. */
export function AreaRequest() {
  const [where, setWhere] = useState("");
  if (!CONTACT.whatsapp && !CONTACT.email) return null;

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = `Please deliver to my area: ${where.trim()}`;
    window.location.assign(
      CONTACT.whatsapp
      ? whatsappLink(CONTACT.whatsapp, text)
      : mailtoLink(CONTACT.email!, "Deliver to my area", text),
    );
  }

  return (
    <form id="area-request" onSubmit={send} className="border-text/10 pt-lg scroll-mt-xxl border-t">
      <label htmlFor="area" className="text-site-question">
        Not in our area yet?
      </label>
      <div className="gap-sm mt-sm flex">
        <input
          id="area"
          required
          value={where}
          onChange={(e) => setWhere(e.target.value)}
          placeholder="Your area or landmark"
          className="border-text/16 bg-text/8 rounded-pill text-site-body px-lg py-sm min-w-0 flex-1 border"
        />
        <button type="submit" className="bg-cream text-on-accent rounded-pill text-site-button px-lg shrink-0">
          Tell us
        </button>
      </div>
    </form>
  );
}
