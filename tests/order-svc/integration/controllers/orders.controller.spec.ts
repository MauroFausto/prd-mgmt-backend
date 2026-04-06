import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CancelOrderUseCase } from "../../../../order-svc/src/application/use-cases/cancel-order.use-case";
import { CompleteOrderUseCase } from "../../../../order-svc/src/application/use-cases/complete-order.use-case";
import { ListOrdersUseCase } from "../../../../order-svc/src/application/use-cases/list-orders.use-case";
import { PlaceOrderUseCase } from "../../../../order-svc/src/application/use-cases/place-order.use-case";
import { OrdersController } from "../../../../order-svc/src/presentation/controllers/orders.controller";
import { JwtAuthGuard } from "../../../../order-svc/src/presentation/guards/jwt-auth.guard";

describe("OrdersController integration", () => {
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
      [PlaceOrderUseCase, ListOrdersUseCase, CompleteOrderUseCase, CancelOrderUseCase],
      OrdersController
    );
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        { provide: PlaceOrderUseCase, useValue: { execute: vi.fn() } },
        { provide: ListOrdersUseCase, useValue: { execute: vi.fn() } },
        { provide: CompleteOrderUseCase, useValue: { execute: vi.fn() } },
        { provide: CancelOrderUseCase, useValue: { execute: vi.fn() } }
      ]
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).get("/api/orders");
    expect(response.status).toBe(401);
  });

  it("executes place/list/get/confirm/cancel/tracking with guard override", async () => {
    const placeMock = vi.fn(async () => ({ id: "order-1", orderNumber: "ORD-1", status: "PENDENTE" }));
    const listMock = vi.fn(async () => [{ id: "order-1", orderNumber: "ORD-1", status: "PENDENTE" }]);
    const completeMock = vi.fn(async () => ({ id: "order-1", status: "CONCLUIDO" }));
    const cancelMock = vi.fn(async () => ({ id: "order-2", status: "CANCELADO" }));

    Reflect.defineMetadata(
      "design:paramtypes",
      [PlaceOrderUseCase, ListOrdersUseCase, CompleteOrderUseCase, CancelOrderUseCase],
      OrdersController
    );
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        { provide: PlaceOrderUseCase, useValue: { execute: placeMock } },
        { provide: ListOrdersUseCase, useValue: { execute: listMock } },
        { provide: CompleteOrderUseCase, useValue: { execute: completeMock } },
        { provide: CancelOrderUseCase, useValue: { execute: cancelMock } }
      ]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const placeResponse = await request(app.getHttpServer()).post("/api/orders").send({
      orderNumber: "ORD-1",
      companyId: "company-1",
      createdByUserId: "user-1",
      deliveryAddressId: "addr-1",
      items: [{ skuId: "SKU-1", quantity: 1, unitPrice: 100 }]
    });
    const listResponse = await request(app.getHttpServer()).get("/api/orders");
    const getByIdResponse = await request(app.getHttpServer()).get("/api/orders/order-1");
    const confirmResponse = await request(app.getHttpServer()).put("/api/orders/order-1/confirm");
    const cancelResponse = await request(app.getHttpServer()).put("/api/orders/order-2/cancel");
    const trackingResponse = await request(app.getHttpServer()).get("/api/orders/order-1/tracking");

    expect(placeResponse.status).toBe(201);
    expect(listResponse.status).toBe(200);
    expect(getByIdResponse.status).toBe(200);
    expect(confirmResponse.status).toBe(200);
    expect(cancelResponse.status).toBe(200);
    expect(trackingResponse.status).toBe(200);
    expect(trackingResponse.body).toEqual({ orderId: "order-1", timeline: [] });
    expect(completeMock).toHaveBeenCalledWith("order-1");
    expect(cancelMock).toHaveBeenCalledWith("order-2");
  });
});
