import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RequestCompanyAccountUseCase } from "../../../../customer-svc/src/application/use-cases/request-company-account.use-case";
import { CustomerCompaniesController } from "../../../../customer-svc/src/presentation/controllers/customer-companies.controller";

describe("CustomerCompaniesController integration", () => {
  let app: INestApplication | null = null;

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("creates a customer account request with pending status", async () => {
    const execute = vi.fn(async () => ({ id: "company-1", status: "PENDING_APPROVAL" }));
    Reflect.defineMetadata("design:paramtypes", [RequestCompanyAccountUseCase], CustomerCompaniesController);
    const moduleRef = await Test.createTestingModule({
      controllers: [CustomerCompaniesController],
      providers: [{ provide: RequestCompanyAccountUseCase, useValue: { execute } }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/customer-account-requests").send({
      tenantId: "tenant-1",
      legalName: "ACME LTDA",
      taxId: "12.345.678/0001-90"
    });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("PENDING_APPROVAL");
    expect(execute).toHaveBeenCalledWith({
      tenantId: "tenant-1",
      legalName: "ACME LTDA",
      taxId: "12.345.678/0001-90"
    });
  });

  it("returns 500 when taxId is empty", async () => {
    const prisma = {
      customerCompany: { create: vi.fn() }
    } as never;
    Reflect.defineMetadata("design:paramtypes", [RequestCompanyAccountUseCase], CustomerCompaniesController);
    const moduleRef = await Test.createTestingModule({
      controllers: [CustomerCompaniesController],
      providers: [RequestCompanyAccountUseCase, { provide: PrismaClient, useValue: prisma }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/customer-account-requests").send({
      tenantId: "tenant-1",
      legalName: "ACME LTDA",
      taxId: ""
    });

    expect(response.status).toBe(400);
  });
});
