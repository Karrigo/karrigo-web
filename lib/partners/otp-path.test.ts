import { expect, test } from "bun:test";
import { partnerOtpRequestPath } from "./otp-path";

// A code is scoped to the account type it was requested for, so a store
// application must ask the store endpoint (a kitchen code can't register a store).
test("a kitchen application requests its code from the kitchen endpoint", () => {
  expect(partnerOtpRequestPath("kitchen")).toBe("/kitchen-auth/email-otp/request");
});

test("a store application requests its code from the store endpoint", () => {
  expect(partnerOtpRequestPath("store")).toBe("/store-auth/email-otp/request");
});
