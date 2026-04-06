import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { PRODUCT_REPOSITORY } from "./application/repositories/product.repository";
import { CreateProductUseCase } from "./application/use-cases/create-product.use-case";
import { DeleteProductUseCase } from "./application/use-cases/delete-product.use-case";
import { GetProductUseCase } from "./application/use-cases/get-product.use-case";
import { ListProductsUseCase } from "./application/use-cases/list-products.use-case";
import { UpdateProductUseCase } from "./application/use-cases/update-product.use-case";
import { PrismaProductRepository } from "./infrastructure/repositories/product.repository";
import { ProductsController } from "./presentation/controllers/products.controller";

@Module({
  imports: [PinoLoggerModule.forService("catalog-svc")],
  controllers: [ProductsController],
  providers: [
    PrismaClient,
    CreateProductUseCase,
    ListProductsUseCase,
    GetProductUseCase,
    UpdateProductUseCase,
    DeleteProductUseCase,
    PrismaProductRepository,
    {
      provide: PRODUCT_REPOSITORY,
      useExisting: PrismaProductRepository
    }
  ]
})
export class AppModule {}
