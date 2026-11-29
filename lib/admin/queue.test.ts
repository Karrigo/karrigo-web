import { describe, expect, test } from "bun:test";
import type { Schemas } from "@/lib/api/types";
import { kitchenItem } from "./queue";

describe("admin queue kitchen details", () => {
  test("queue_kitchen_details_have_no_sells_row", () => {
    const kitchen = {
      id: "k1", name: "Mama Put", status: "PENDING", area: "Yaba", cuisine: "Nigerian",
      createdAt: new Date(Date.UTC(2026, 9, 1)).toISOString(), riderBaseFeeNaira: 500,
      servesFood: true, servesGrocery: true,
    } as unknown as Schemas["KitchenResponseDto"];
    const keys = kitchenItem(kitchen).fields.map((f) => f.key);
    expect(keys).not.toContain("Sells");
    expect(keys).toContain("Area");
  });
});
