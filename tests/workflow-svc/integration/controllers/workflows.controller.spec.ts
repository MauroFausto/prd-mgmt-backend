import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OpenWorkflowUseCase } from "../../../../workflow-svc/src/application/use-cases/open-workflow.use-case";
import { WorkflowsController } from "../../../../workflow-svc/src/presentation/controllers/workflows.controller";

describe("WorkflowsController integration", () => {
  let app: INestApplication | null = null;

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("opens a workflow and returns OPEN status", async () => {
    const execute = vi.fn(async () => ({ id: "wf-1", status: "OPEN" }));
    Reflect.defineMetadata("design:paramtypes", [OpenWorkflowUseCase], WorkflowsController);
    const moduleRef = await Test.createTestingModule({
      controllers: [WorkflowsController],
      providers: [{ provide: OpenWorkflowUseCase, useValue: { execute } }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/workflows").send({
      productId: "product-1",
      workflowType: "PRODUCT_APPROVAL"
    });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("OPEN");
    expect(execute).toHaveBeenCalledWith({
      productId: "product-1",
      workflowType: "PRODUCT_APPROVAL"
    });
  });

  it("returns 500 when workflowType is empty", async () => {
    const prisma = {
      approvalWorkflow: { create: vi.fn() }
    } as never;
    Reflect.defineMetadata("design:paramtypes", [OpenWorkflowUseCase], WorkflowsController);
    const moduleRef = await Test.createTestingModule({
      controllers: [WorkflowsController],
      providers: [OpenWorkflowUseCase, { provide: PrismaClient, useValue: prisma }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/workflows").send({
      productId: "product-1",
      workflowType: ""
    });

    expect(response.status).toBe(400);
  });
});
