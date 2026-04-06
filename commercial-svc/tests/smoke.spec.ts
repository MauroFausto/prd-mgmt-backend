import { describe, expect, it } from "vitest";
import { PriceList } from "../src/domain/entities/price-list.entity";

describe("commercial smoke", () => {
  it("creates price list", () => {
    const pl = PriceList.create({ companyId: "c", code: "PL", currencyCode: "BRL" });
    expect(pl.code).toBe("PL");
  });
});
