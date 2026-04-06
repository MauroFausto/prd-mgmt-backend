import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProcessOutboxUseCase } from "../../../../integration-svc/src/application/use-cases/process-outbox.use-case";
import { OutboxController } from "../../../../integration-svc/src/presentation/controllers/outbox.controller";

describe("OutboxController integration", () => {
  let app: INestApplication | null = null;

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("enqueues a new outbox event", async () => {
    const execute = vi.fn(async () => ({ id: "evt-1", status: "PENDING" }));
    Reflect.defineMetadata("design:paramtypes", [ProcessOutboxUseCase], OutboxController);
    const moduleRef = await Test.createTestingModule({
      controllers: [OutboxController],
      providers: [{ provide: ProcessOutboxUseCase, useValue: { execute } }]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/outbox").send({
      eventType: "PRICE_CHANGED",
      payload: { skuId: "SKU-1", oldPrice: 10, newPrice: 12 }
    });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("PENDING");
    expect(execute).toHaveBeenCalledWith({
      eventType: "PRICE_CHANGED",
      payload: { skuId: "SKU-1", oldPrice: 10, newPrice: 12 }
    });
  });
});
