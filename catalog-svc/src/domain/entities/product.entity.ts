import { AggregateRoot, Guard } from "@product-mgmt/shared";
import { UniqueEntityId } from "@product-mgmt/shared";

type ProductProps = {
  code: string;
  name: string;
  familyId: string;
  categoryId: string;
  brandId: string;
  description: string;
  price: number;
  stockQuantity: number;
  lifecycleState: "DRAFT" | "ACTIVE" | "SUSPENDED" | "ARCHIVED";
  approvalState: "NOT_SUBMITTED" | "PENDING_REVIEW" | "APPROVED" | "REJECTED";
  deletedAt: Date | null;
};

export class Product extends AggregateRoot<ProductProps> {
  static create(input: Omit<ProductProps, "lifecycleState" | "approvalState" | "deletedAt">): Product {
    Guard.againstEmptyString(input.code, "code");
    Guard.againstEmptyString(input.name, "name");
    Guard.againstEmptyString(input.description, "description");
    if (input.price < 0) {
      throw new Error("price cannot be negative");
    }
    if (input.stockQuantity < 0) {
      throw new Error("stockQuantity cannot be negative");
    }
    return new Product({
      ...input,
      lifecycleState: "DRAFT",
      approvalState: "NOT_SUBMITTED",
      deletedAt: null
    });
  }

  static restore(input: ProductProps & { id: string }): Product {
    return new Product(
      {
        code: input.code,
        name: input.name,
        familyId: input.familyId,
        categoryId: input.categoryId,
        brandId: input.brandId,
        description: input.description,
        price: input.price,
        stockQuantity: input.stockQuantity,
        lifecycleState: input.lifecycleState,
        approvalState: input.approvalState,
        deletedAt: input.deletedAt
      },
      UniqueEntityId.create(input.id)
    );
  }

  update(input: {
    name?: string;
    familyId?: string;
    categoryId?: string;
    brandId?: string;
    description?: string;
    price?: number;
    stockQuantity?: number;
  }): void {
    if (input.name !== undefined) {
      Guard.againstEmptyString(input.name, "name");
      this.props.name = input.name;
    }
    if (input.familyId !== undefined) this.props.familyId = input.familyId;
    if (input.categoryId !== undefined) this.props.categoryId = input.categoryId;
    if (input.brandId !== undefined) this.props.brandId = input.brandId;
    if (input.description !== undefined) {
      Guard.againstEmptyString(input.description, "description");
      this.props.description = input.description;
    }
    if (input.price !== undefined) {
      if (input.price < 0) throw new Error("price cannot be negative");
      this.props.price = input.price;
    }
    if (input.stockQuantity !== undefined) {
      if (input.stockQuantity < 0) throw new Error("stockQuantity cannot be negative");
      this.props.stockQuantity = input.stockQuantity;
    }
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
  }

  adjustStock(delta: number): void {
    const next = this.props.stockQuantity + delta;
    if (next < 0) {
      throw new Error("insufficient stock");
    }
    this.props.stockQuantity = next;
  }

  get code(): string {
    return this.props.code;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string {
    return this.props.description;
  }

  get price(): number {
    return this.props.price;
  }

  get stockQuantity(): number {
    return this.props.stockQuantity;
  }

  get lifecycleState(): ProductProps["lifecycleState"] {
    return this.props.lifecycleState;
  }

  get approvalState(): ProductProps["approvalState"] {
    return this.props.approvalState;
  }

  get familyId(): string {
    return this.props.familyId;
  }

  get categoryId(): string {
    return this.props.categoryId;
  }

  get brandId(): string {
    return this.props.brandId;
  }

  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }
}
