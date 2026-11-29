/**
 * Customer and rider accounts are separate, even with the same email, so every
 * sign-up, code and sign-in request says which one it is about. The website is
 * for customers (and kitchens, through their own sign-in); riders use the app.
 */
export function customerAuthBody<T extends object>(body: T): T & { role: "CUSTOMER" } {
  return { ...body, role: "CUSTOMER" };
}
