import { Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Product } from "../../domain/entities/product.entity";
import { ProductRepository } from "../../application/repositories/product.repository";

type ProductRecord = {
  id: string;
  code: string;
  name: string;
  familyId: string;
  categoryId: string;
  brandId: string;
  description: string;
  price: number | string;
  stockQuantity: number;
  lifecycleState: string;
  approvalState: string;
  deletedAt: Date | null;
};

type ProductDelegate = {
  create(args: unknown): Promise<unknown>;
  findUnique(args: unknown): Promise<ProductRecord | null>;
  findMany(args: unknown): Promise<ProductRecord[]>;
  update(args: unknown): Promise<unknown>;
};

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get productDelegate(): ProductDelegate {
    return (this.prisma as unknown as { product: ProductDelegate }).product;
  }

  async create(product: Product): Promise<Product> {
    await this.productDelegate.create({
      data: {
        id: product.id.toString(),
        code: product.code,
        name: product.name,
        familyId: product.familyId,
        categoryId: product.categoryId,
        brandId: product.brandId,
        description: product.description,
        price: product.price,
        stockQuantity: product.stockQuantity,
        lifecycleState: product.lifecycleState,
        approvalState: product.approvalState,
        publicationState: "DRAFT"
      }
    });
    return product;
  }

  async findById(id: string): Promise<Product | null> {
    const record = await this.productDelegate.findUnique({ where: { id } });
    if (!record || record.deletedAt) return null;
    return Product.restore({
      id: record.id,
      code: record.code,
      name: record.name,
      familyId: record.familyId,
      categoryId: record.categoryId,
      brandId: record.brandId,
      description: record.description,
      price: Number(record.price),
      stockQuantity: record.stockQuantity,
      lifecycleState: record.lifecycleState as "DRAFT" | "ACTIVE" | "SUSPENDED" | "ARCHIVED",
      approvalState: record.approvalState as "NOT_SUBMITTED" | "PENDING_REVIEW" | "APPROVED" | "REJECTED",
      deletedAt: record.deletedAt
    });
  }

  async list(): Promise<Product[]> {
    const records = await this.productDelegate.findMany({
      where: { deletedAt: null },
      orderBy: { code: "asc" }
    });
    return records.map((record) =>
      Product.restore({
        id: record.id,
        code: record.code,
        name: record.name,
        familyId: record.familyId,
        categoryId: record.categoryId,
        brandId: record.brandId,
        description: record.description,
        price: Number(record.price),
        stockQuantity: record.stockQuantity,
        lifecycleState: record.lifecycleState as "DRAFT" | "ACTIVE" | "SUSPENDED" | "ARCHIVED",
        approvalState: record.approvalState as "NOT_SUBMITTED" | "PENDING_REVIEW" | "APPROVED" | "REJECTED",
        deletedAt: record.deletedAt
      })
    );
  }

  async update(product: Product): Promise<Product> {
    await this.productDelegate.update({
      where: { id: product.id.toString() },
      data: {
        name: product.name,
        familyId: product.familyId,
        categoryId: product.categoryId,
        brandId: product.brandId,
        description: product.description,
        price: product.price,
        stockQuantity: product.stockQuantity
      }
    });
    return product;
  }

  async softDelete(id: string): Promise<void> {
    await this.productDelegate.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}
