import { CUSTOMER_FAQS, type Faq } from "@/lib/site-content";

/** Native <details>: an accordion with no client JavaScript. */
export function FaqList({ items = CUSTOMER_FAQS }: { items?: Faq[] }) {
  return (
    <div className="gap-sm flex flex-col">
      {items.map((faq) => (
        <details key={faq.q} className="faq-item group bg-bg rounded-panel-xs px-xl py-xs">
          <summary className="text-site-question gap-md py-lg flex list-none items-center justify-between">
            {faq.q}
            <span
              aria-hidden
              className="bg-surface-raised grid size-[28px] flex-none place-items-center rounded-full leading-none transition-transform duration-(--duration-normal) group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="text-site-answer text-text-secondary mb-lg max-w-[60ch]">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
