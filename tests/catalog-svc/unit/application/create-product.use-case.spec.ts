import { describe, expect, it } from "vitest";
import { ProductRepository } from "../../../../catalog-svc/src/application/repositories/product.repository";
import { CreateProductUseCase } from "../../../../catalog-svc/src/application/use-cases/create-product.use-case";
import { Product } from "../../../../catalog-svc/src/domain/entities/product.entity";

describe("CreateProductUseCase", () => {
  it("creates product payload", async () => {
    const repository: ProductRepository = {
      create: async (product: Product) => product,
      findById: async () => null,
      list: async () => [],
      update: async (product: Product) => product,
      softDelete: async () => undefined
    };
    const useCase = new CreateProductUseCase(repository);
    const result = await useCase.execute({
      code: "P-100",
      name: "Keyboard",
      familyId: "f",
      categoryId: "c",
      brandId: "b",
      description: "Mechanical keyboard",
      price: 199.9,
      stockQuantity: 10
    });
    expect(result.code).toBe("P-100");
    expect(result.stockQuantity).toBe(10);
  });
});
