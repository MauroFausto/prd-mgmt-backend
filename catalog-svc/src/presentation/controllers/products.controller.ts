import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { CreateProductUseCase } from "../../application/use-cases/create-product.use-case";
import { DeleteProductUseCase } from "../../application/use-cases/delete-product.use-case";
import { GetProductUseCase } from "../../application/use-cases/get-product.use-case";
import { ListProductsUseCase } from "../../application/use-cases/list-products.use-case";
import { UpdateProductUseCase } from "../../application/use-cases/update-product.use-case";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";

@Controller("api/products")
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly listProductsUseCase: ListProductsUseCase,
    private readonly getProductUseCase: GetProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase
  ) {}

  @Post()
  create(
    @Body()
    body: {
      code: string;
      name: string;
      familyId: string;
      categoryId: string;
      brandId: string;
      description: string;
      price: number;
      stockQuantity: number;
    }
  ) {
    return this.createProductUseCase.execute(body);
  }

  @Get()
  list() {
    return this.listProductsUseCase.execute();
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.getProductUseCase.execute(id);
  }

  @Put(":id")
  update(
    @Param("id") id: string,
    @Body()
    body: {
      name?: string;
      familyId?: string;
      categoryId?: string;
      brandId?: string;
      description?: string;
      price?: number;
      stockQuantity?: number;
    }
  ) {
    return this.updateProductUseCase.execute(id, body);
  }

  @Delete(":id")
  async delete(@Param("id") id: string) {
    await this.deleteProductUseCase.execute(id);
    return { success: true };
  }
}
