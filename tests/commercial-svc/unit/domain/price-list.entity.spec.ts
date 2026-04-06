import { describe, expect, it } from "vitest";
import { PriceList } from "../../../../commercial-svc/src/domain/entities/price-list.entity";

describe("PriceList", () => {
  it("creates active price list", () => {
    const priceList = PriceList.create({ companyId: "co-1", code: "PL-01", currencyCode: "BRL" });
    expect(priceList.code).toBe("PL-01");
  });
});
