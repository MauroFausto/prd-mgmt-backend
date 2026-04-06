import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Product } from "../../domain/entities/product.entity";
import { PRODUCT_REPOSITORY, ProductRepository } from "../repositories/product.repository";

export type UpdateProductRequest = {
  name?: string;
  familyId?: string;
  categoryId?: string;
  brandId?: string;
  description?: string;
  price?: number;
  stockQuantity?: number;
};

@Injectable()
export class UpdateProductUseCase {
  constructor(@Inject(PRODUCT_REPOSITORY) private readonly productRepository: ProductRepository) {}

  async execute(id: string, request: UpdateProductRequest): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    product.update(request);
    return this.productRepository.update(product);
  }
}
