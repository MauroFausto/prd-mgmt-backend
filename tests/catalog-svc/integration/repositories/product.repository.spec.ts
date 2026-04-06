import { describe, expect, it, vi } from "vitest";
import { Product } from "../../../../catalog-svc/src/domain/entities/product.entity";
import { PrismaProductRepository } from "../../../../catalog-svc/src/infrastructure/repositories/product.repository";

describe("ProductRepository integration", () => {
  it("maps domain product to prisma create payload", async () => {
    const create = vi.fn(async () => ({}));
    const prisma = {
      product: {
        create,
        findUnique: vi.fn(),
        findMany: vi.fn(),
        update: vi.fn()
      }
    };
    const repository = new PrismaProductRepository(prisma as never);
    const product = Product.create({
      code: "P-1",
      name: "Notebook",
      familyId: "family-1",
      categoryId: "category-1",
      brandId: "brand-1",
      description: "14in",
      price: 3000,
      stockQuantity: 10
    });

    await repository.create(product);

    expect(create).toHaveBeenCalledOnce();
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          code: "P-1",
          name: "Notebook",
          price: 3000,
          stockQuantity: 10,
          publicationState: "DRAFT"
        })
      })
    );
  });

  it("returns null for deleted product records", async () => {
    const prisma = {
      product: {
        create: vi.fn(),
        findUnique: vi.fn(async () => ({
          id: "prod-1",
          code: "P-1",
          name: "Notebook",
          familyId: "family-1",
          categoryId: "category-1",
          brandId: "brand-1",
          description: "14in",
          price: "3000",
          stockQuantity: 10,
          lifecycleState: "DRAFT",
          approvalState: "NOT_SUBMITTED",
          deletedAt: new Date()
        })),
        findMany: vi.fn(),
        update: vi.fn()
      }
    };
    const repository = new PrismaProductRepository(prisma as never);

    const result = await repository.findById("prod-1");

    expect(result).toBeNull();
  });
});
