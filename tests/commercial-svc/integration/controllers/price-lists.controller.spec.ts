import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CreatePriceListUseCase } from "../../../../commercial-svc/src/application/use-cases/create-price-list.use-case";
import { PriceListsController } from "../../../../commercial-svc/src/presentation/controllers/price-lists.controller";

describe("PriceListsController integration", () => {
  let app: INestApplication | null = null;

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("creates a price list from request payload", async () => {
    const execute = vi.fn(async () => ({ id: "pl-1", code: "B2B-BASIC" }));
    Reflect.defineMetadata("design:paramtypes", [CreatePriceListUseCase], PriceListsController);
    const moduleRef = await Test.createTestingModule({
      controllers: [PriceListsController],
      providers: [{ provide: CreatePriceListUseCase, useValue: { execute } }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/price-lists").send({
      companyId: "company-1",
      code: "B2B-BASIC",
      currencyCode: "BRL"
    });

    expect(response.status).toBe(201);
    expect(response.body.code).toBe("B2B-BASIC");
    expect(execute).toHaveBeenCalledWith({
      companyId: "company-1",
      code: "B2B-BASIC",
      currencyCode: "BRL"
    });
  });

  it("returns 500 when companyId is empty", async () => {
    const prisma = {
      priceList: { create: vi.fn() }
    } as never;
    Reflect.defineMetadata("design:paramtypes", [CreatePriceListUseCase], PriceListsController);
    const moduleRef = await Test.createTestingModule({
      controllers: [PriceListsController],
      providers: [CreatePriceListUseCase, { provide: PrismaClient, useValue: prisma }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/price-lists").send({
      companyId: "",
      code: "B2B-BASIC",
      currencyCode: "BRL"
    });

    expect(response.status).toBe(400);
  });
});
