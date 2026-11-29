import { describe, expect, test } from "bun:test";

import { phoneSchema } from "./schema";

const check = (phone: string, confirmPhone = phone) => phoneSchema.safeParse({ phone, confirmPhone });

describe("phoneSchema (the number the rider calls)", () => {
  test("accepts the local and international forms, with spaces or dashes, and keeps only the digits", () => {
    expect(check("0803 123 4567")).toMatchObject({ success: true, data: { phone: "08031234567" } });
    expect(check("080-3123-4567").success).toBe(true);
    expect(check("+234 803 123 4567")).toMatchObject({ success: true, data: { phone: "2348031234567" } });
  });

  test("drops the extra 0 people type after +234, so the stored number is real", () => {
    expect(check("+234 0803 123 4567")).toMatchObject({ success: true, data: { phone: "2348031234567" } });
  });

  test("rejects the wrong length, letters and an empty field", () => {
    expect(check("0803123456").success).toBe(false); // 10 digits
    expect(check("080312345678").success).toBe(false); // 12 digits
    expect(check("abcdefghijk").success).toBe(false);
    expect(check("").success).toBe(false);
  });

  test("rejects two numbers that don't match, on the confirm field", () => {
    const result = check("08031234567", "08031234568");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(["confirmPhone"]);
      expect(result.error.issues[0].message).toBe("The two phone numbers don't match.");
    }
  });

  test("treats the same number typed in two forms as a match", () => {
    expect(check("0803 123 4567", "08031234567").success).toBe(true);
  });
});
