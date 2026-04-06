import { describe, expect, it } from "vitest";
import { Product } from "../src/domain/entities/product.entity";

describe("catalog smoke", () => {
  it("creates product", () => {
    const product = Product.create({
      code: "P",
      name: "N",
      familyId: "f",
      categoryId: "c",
      brandId: "b",
      description: "D",
      price: 1,
      stockQuantity: 1
    });
    expect(product.approvalState).toBe("NOT_SUBMITTED");
  });
});
