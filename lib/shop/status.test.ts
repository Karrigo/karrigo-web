import { describe, expect, test } from "bun:test";
import { clockTime, statusLabel } from "./status";

describe("clockTime", () => {
  test("reads 24h times the way people say them", () => {
    expect(clockTime("08:00")).toBe("8am");
    expect(clockTime("12:30")).toBe("12:30pm");
    expect(clockTime("00:00")).toBe("12am");
    expect(clockTime("22:00")).toBe("10pm");
    expect(clockTime("soon")).toBeNull();
  });
});

describe("statusLabel", () => {
  test("an open store says until when", () => {
    expect(statusLabel({ open: true, closesAt: "21:00" })).toBe("Open · till 9pm");
  });
  test("a kitchen publishes no hours", () => {
    expect(statusLabel({ open: true })).toBe("Open now");
    expect(statusLabel({ open: false })).toBe("Closed");
  });
  test("a closed store says when it opens, if that is today or tomorrow", () => {
    expect(statusLabel({ open: false, opensNext: { daysAhead: 0, time: "08:00" } })).toBe("Closed · opens 8am");
    expect(statusLabel({ open: false, opensNext: { daysAhead: 1, time: "09:00" } })).toBe("Closed · opens 9am tomorrow");
    expect(statusLabel({ open: false, opensNext: { daysAhead: 3, time: "09:00" } })).toBe("Closed");
  });
});
