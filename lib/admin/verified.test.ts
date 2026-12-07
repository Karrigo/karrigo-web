import { describe, expect, test } from "bun:test";

import { isVerified, parseVerifiedFilter, verifiedBlockedReason, verifiedParam, verifiedQuery } from "./verified";

describe("parseVerifiedFilter", () => {
  test("reads true and false", () => {
    expect(parseVerifiedFilter("true")).toBe("verified");
    expect(parseVerifiedFilter("false")).toBe("unverified");
  });

  test("anything else falls back to All", () => {
    for (const raw of [undefined, "", "yes", "TRUE", "1", ["true", "false"]]) {
      expect(parseVerifiedFilter(raw)).toBe("all");
    }
  });
});

describe("verifiedQuery / verifiedParam", () => {
  test("All sends nothing", () => {
    expect(verifiedQuery("all")).toBeUndefined();
    expect(verifiedParam("all")).toBe("");
  });

  test("Verified and Not verified map to true and false", () => {
    expect(verifiedQuery("verified")).toBe(true);
    expect(verifiedQuery("unverified")).toBe(false);
    expect(verifiedParam("verified")).toBe("true");
    expect(verifiedParam("unverified")).toBe("false");
  });
});

describe("isVerified", () => {
  test("prefers the verified flag", () => {
    expect(isVerified({ verified: true })).toBe(true);
    expect(isVerified({ verified: false, verifiedAt: "2026-01-01T00:00:00Z" })).toBe(false);
  });

  test("falls back to verifiedAt on list rows", () => {
    expect(isVerified({ verifiedAt: "2026-01-01T00:00:00Z" })).toBe(true);
    expect(isVerified({ verifiedAt: null })).toBe(false);
    expect(isVerified({})).toBe(false);
  });
});

describe("verifiedBlockedReason", () => {
  test("a business that was never approved can't be verified yet", () => {
    expect(verifiedBlockedReason({ verified: false, neverApproved: true }, "kitchen")).toBe(
      "Approve this kitchen before verifying it.",
    );
    expect(verifiedBlockedReason({ verified: false, neverApproved: true }, "store")).toBe(
      "Approve this store before verifying it.",
    );
  });

  test("an approved business can be verified", () => {
    expect(verifiedBlockedReason({ verified: false, neverApproved: false }, "kitchen")).toBeNull();
  });

  test("removing verification is never blocked, even on a never-approved row", () => {
    expect(verifiedBlockedReason({ verified: true, neverApproved: true }, "store")).toBeNull();
  });
});
