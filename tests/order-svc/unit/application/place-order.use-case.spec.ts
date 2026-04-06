import { describe, expect, it } from "vitest";
import { OrderRepository } from "../../../../order-svc/src/application/repositories/order.repository";
import { StockRepository } from "../../../../order-svc/src/application/repositories/stock.repository";
import { PlaceOrderUseCase } from "../../../../order-svc/src/application/use-cases/place-order.use-case";
import { Order } from "../../../../order-svc/src/domain/entities/order.entity";

describe("PlaceOrderUseCase", () => {
  it("creates order when stock is available", async () => {
    const orderRepository: OrderRepository = {
      create: async (order: Order) => order,
      findById: async () => null,
      list: async () => [],
      update: async (order: Order) => order
    };
    const stockRepository: StockRepository = {
      ensureAvailability: async () => undefined,
      consume: async () => undefined,
      setStock: async () => undefined
    };
    const useCase = new PlaceOrderUseCase(orderRepository, stockRepository);

    const order = await useCase.execute({
      orderNumber: "ORD-0",
      companyId: "COMP-1",
      createdByUserId: "USER-1",
      deliveryAddressId: "ADDR-1",
      items: [{ skuId: "SKU-1", quantity: 1, unitPrice: 20 }]
    });

    expect(order.status).toBe("PENDENTE");
    expect(order.totalAmount).toBe(20);
  });

  it("throws when stock is insufficient", async () => {
    const orderRepository: OrderRepository = {
      create: async (order: Order) => order,
      findById: async () => null,
      list: async () => [],
      update: async (order: Order) => order
    };
    const stockRepository: StockRepository = {
      ensureAvailability: async () => {
        throw new Error("insufficient stock for sku SKU-1");
      },
      consume: async () => undefined,
      setStock: async () => undefined
    };
    const useCase = new PlaceOrderUseCase(orderRepository, stockRepository);

    await expect(
      useCase.execute({
        orderNumber: "ORD-1",
        companyId: "COMP-1",
        createdByUserId: "USER-1",
        deliveryAddressId: "ADDR-1",
        items: [{ skuId: "SKU-1", quantity: 10, unitPrice: 20 }]
      })
    ).rejects.toThrow("insufficient stock");
  });
});
