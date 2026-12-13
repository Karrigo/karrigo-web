/**
 * How people reach Karrigo. One place, so the contact page, the legal pages
 * and the store sign-up page never disagree. Anything left null is simply not
 * shown: never put a number or address here that is not monitored.
 */
export const CONTACT = {
  /** International format without the plus, e.g. "2348031234567". */
  whatsapp: null as string | null,
  /** As it should be read and dialled, e.g. "+234 803 123 4567". */
  phone: null as string | null,
  email: "support@karrigo.app" as string | null,
  hours: "Mon–Sat, 8am–8pm WAT" as string | null,
};

export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailtoLink = (email: string, subject: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** The quickest way we can actually be reached: WhatsApp once there is a
 *  number, email until then. */
export function supportLink(subject = "Help with Karrigo"): { href: string; label: string } | null {
  if (CONTACT.whatsapp) return { href: whatsappLink(CONTACT.whatsapp, "Hello Karrigo, "), label: "Chat with us on WhatsApp" };
  if (CONTACT.email) return { href: mailtoLink(CONTACT.email, subject), label: "Email our team" };
  return null;
}
