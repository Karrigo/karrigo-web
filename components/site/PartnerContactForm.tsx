"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";
import { CONTACT, mailtoLink, whatsappLink } from "@/lib/contact";

const KINDS = ["Kitchen", "Store", "Rider"] as const;

const FIELDS = [
  { name: "name", label: "Your name", placeholder: "Full name", autoComplete: "name" },
  { name: "business", label: "Business name", placeholder: "e.g. Mama Ngozi's Kitchen", autoComplete: "organization" },
  { name: "phone", label: "Phone number", placeholder: "080…", autoComplete: "tel" },
  { name: "area", label: "Area", placeholder: "e.g. Wadata, near the market", autoComplete: "address-level2" },
] as const;

/** Writes the message for the visitor and opens it in WhatsApp or their mail
 *  app. Nothing is sent from this page: there is no enquiry endpoint. */
export function PartnerContactForm() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("Kitchen");
  if (!CONTACT.whatsapp && !CONTACT.email) return null;
  const via = CONTACT.whatsapp ? "WhatsApp" : "your email app";
  const fields = FIELDS.filter((f) => !(kind === "Rider" && f.name === "business"));

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [`I'd like to join Karrigo: ${kind}.`, ...fields.map((f) => `${f.label}: ${data.get(f.name)}`)].join("\n");
    window.location.assign(
      CONTACT.whatsapp
      ? whatsappLink(CONTACT.whatsapp, text)
      : mailtoLink(CONTACT.email!, `Partner enquiry: ${kind}`, text),
    );
  }

  return (
    <form onSubmit={send} className="gap-lg flex flex-col">
      <h2 className="text-panel-small text-cream">Talk to our partner team</h2>
      <p className="text-site-answer text-text/75">
        Fill this in and we&rsquo;ll open it in {via}, ready to send. Or apply online straight away.
      </p>
      <div role="group" aria-label="What are you joining as?" className="bg-text/8 border-text/12 rounded-pill p-xs inline-flex self-start border">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={cn("rounded-pill text-site-button px-lg py-sm", kind === k ? "bg-accent text-on-accent" : "text-text/75")}
          >
            {k}
          </button>
        ))}
      </div>
      {fields.map((f) => (
        <label key={f.name} className="text-site-label text-cream gap-xs flex flex-col font-bold">
          {f.label}
          <input
            name={f.name}
            required
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            className="border-text/16 bg-text/8 text-text rounded-field text-site-body p-md border font-medium"
          />
        </label>
      ))}
      <button type="submit" className="bg-accent text-on-accent rounded-pill text-site-button py-lg font-extrabold">
        Send my details
      </button>
    </form>
  );
}
