import { describe, expect, it } from "vitest";
import { ProductRepository } from "../../../../catalog-svc/src/application/repositories/product.repository";
import { UpdateProductUseCase } from "../../../../catalog-svc/src/application/use-cases/update-product.use-case";
import { Product } from "../../../../catalog-svc/src/domain/entities/product.entity";

describe("UpdateProductUseCase", () => {
  it("updates product price and stock", async () => {
    const product = Product.create({
      code: "P-200",
      name: "Headset",
      familyId: "fam-1",
      categoryId: "cat-1",
      brandId: "br-1",
      description: "Gaming headset",
      price: 350,
      stockQuantity: 5
    });
    const repository: ProductRepository = {
      create: async (entity: Product) => entity,
      findById: async () => product,
      list: async () => [product],
      update: async (entity: Product) => entity,
      softDelete: async () => undefined
    };
    const useCase = new UpdateProductUseCase(repository);

    const result = await useCase.execute(product.id.toString(), { price: 300, stockQuantity: 9 });

    expect(result.price).toBe(300);
    expect(result.stockQuantity).toBe(9);
  });
});
