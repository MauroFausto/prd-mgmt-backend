import { Product } from "../../domain/entities/product.entity";

export const PRODUCT_REPOSITORY = "PRODUCT_REPOSITORY";

export interface ProductRepository {
  create(product: Product): Promise<Product>;
  findById(id: string): Promise<Product | null>;
  list(): Promise<Product[]>;
  update(product: Product): Promise<Product>;
  softDelete(id: string): Promise<void>;
}
