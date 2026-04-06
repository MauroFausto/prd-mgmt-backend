import { describe, expect, it } from "vitest";
import { Product } from "../../../../catalog-svc/src/domain/entities/product.entity";

describe("Product entity", () => {
  it("starts as draft and not submitted", () => {
    const product = Product.create({
      code: "P-1",
      name: "Mouse",
      familyId: "f-1",
      categoryId: "c-1",
      brandId: "b-1",
      description: "Wireless mouse",
      price: 59.9,
      stockQuantity: 8
    });
    expect(product.lifecycleState).toBe("DRAFT");
    expect(product.approvalState).toBe("NOT_SUBMITTED");
    expect(product.stockQuantity).toBe(8);
  });

  it("rejects negative price", () => {
    expect(() =>
      Product.create({
        code: "P-2",
        name: "Mouse",
        familyId: "f-1",
        categoryId: "c-1",
        brandId: "b-1",
        description: "Wireless mouse",
        price: -1,
        stockQuantity: 8
      })
    ).toThrow("price cannot be negative");
  });

  it("rejects stock adjustments that make stock negative", () => {
    const product = Product.create({
      code: "P-3",
      name: "Keyboard",
      familyId: "f-1",
      categoryId: "c-1",
      brandId: "b-1",
      description: "Mechanical keyboard",
      price: 200,
      stockQuantity: 2
    });

    expect(() => product.adjustStock(-3)).toThrow("insufficient stock");
  });
});
