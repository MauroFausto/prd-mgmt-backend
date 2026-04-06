import { Inject, Injectable } from "@nestjs/common";
import { Product } from "../../domain/entities/product.entity";
import { PRODUCT_REPOSITORY, ProductRepository } from "../repositories/product.repository";

export type CreateProductRequest = {
  code: string;
  name: string;
  familyId: string;
  categoryId: string;
  brandId: string;
  description: string;
  price: number;
  stockQuantity: number;
};

@Injectable()
export class CreateProductUseCase {
  constructor(@Inject(PRODUCT_REPOSITORY) private readonly productRepository: ProductRepository) {}

  async execute(request: CreateProductRequest): Promise<Product> {
    const product = Product.create(request);
    return this.productRepository.create(product);
  }
}
