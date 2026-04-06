import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CreateProductUseCase } from "../../../../catalog-svc/src/application/use-cases/create-product.use-case";
import { DeleteProductUseCase } from "../../../../catalog-svc/src/application/use-cases/delete-product.use-case";
import { GetProductUseCase } from "../../../../catalog-svc/src/application/use-cases/get-product.use-case";
import { ListProductsUseCase } from "../../../../catalog-svc/src/application/use-cases/list-products.use-case";
import { UpdateProductUseCase } from "../../../../catalog-svc/src/application/use-cases/update-product.use-case";
import { JwtAuthGuard } from "../../../../catalog-svc/src/presentation/guards/jwt-auth.guard";
import { ProductsController } from "../../../../catalog-svc/src/presentation/controllers/products.controller";

describe("ProductsController integration", () => {
  let app: INestApplication | null = null;

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("returns 401 when bearer token is missing", async () => {
    Reflect.defineMetadata(
      "design:paramtypes",
      [CreateProductUseCase, ListProductsUseCase, GetProductUseCase, UpdateProductUseCase, DeleteProductUseCase],
      ProductsController
    );
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        { provide: CreateProductUseCase, useValue: { execute: vi.fn() } },
        { provide: ListProductsUseCase, useValue: { execute: vi.fn() } },
        { provide: GetProductUseCase, useValue: { execute: vi.fn() } },
        { provide: UpdateProductUseCase, useValue: { execute: vi.fn() } },
        { provide: DeleteProductUseCase, useValue: { execute: vi.fn() } }
      ]
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).get("/api/products");
    expect(response.status).toBe(401);
  });

  it("executes create/list/get/update/delete with valid guard override", async () => {
    const createMock = vi.fn(async () => ({ code: "P-1", name: "Name" }));
    const listMock = vi.fn(async () => [{ id: "1", code: "P-1" }]);
    const getMock = vi.fn(async () => ({ id: "1", code: "P-1" }));
    const updateMock = vi.fn(async () => ({ id: "1", code: "P-1", name: "Updated" }));
    const deleteMock = vi.fn(async () => undefined);

    Reflect.defineMetadata(
      "design:paramtypes",
      [CreateProductUseCase, ListProductsUseCase, GetProductUseCase, UpdateProductUseCase, DeleteProductUseCase],
      ProductsController
    );
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        { provide: CreateProductUseCase, useValue: { execute: createMock } },
        { provide: ListProductsUseCase, useValue: { execute: listMock } },
        { provide: GetProductUseCase, useValue: { execute: getMock } },
        { provide: UpdateProductUseCase, useValue: { execute: updateMock } },
        { provide: DeleteProductUseCase, useValue: { execute: deleteMock } }
      ]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const createResponse = await request(app.getHttpServer()).post("/api/products").send({
      code: "P-1",
      name: "Name",
      familyId: "f1",
      categoryId: "c1",
      brandId: "b1",
      description: "desc",
      price: 100,
      stockQuantity: 5
    });
    const listResponse = await request(app.getHttpServer()).get("/api/products");
    const getResponse = await request(app.getHttpServer()).get("/api/products/1");
    const updateResponse = await request(app.getHttpServer()).put("/api/products/1").send({ name: "Updated" });
    const deleteResponse = await request(app.getHttpServer()).delete("/api/products/1");

    expect(createResponse.status).toBe(201);
    expect(listResponse.status).toBe(200);
    expect(getResponse.status).toBe(200);
    expect(updateResponse.status).toBe(200);
    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body).toEqual({ success: true });
    expect(createMock).toHaveBeenCalledOnce();
    expect(listMock).toHaveBeenCalledTimes(1);
    expect(getMock).toHaveBeenCalledWith("1");
    expect(updateMock).toHaveBeenCalledWith("1", { name: "Updated" });
    expect(deleteMock).toHaveBeenCalledWith("1");
  });
});
