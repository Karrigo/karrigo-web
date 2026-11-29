import type { PartnerSide } from "./separate-account";

/**
 * The endpoint that emails a sign-up code for this side. Kitchen and store
 * accounts are separate, and a code only works for the type it was requested
 * for, so a store application must not ask the kitchen endpoint.
 */
export function partnerOtpRequestPath(side: PartnerSide): string {
  return side === "store" ? "/store-auth/email-otp/request" : "/kitchen-auth/email-otp/request";
}
