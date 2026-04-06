import { NotFoundException } from "@nestjs/common";
import { describe, expect, it, vi } from "vitest";
import { OrderRepository } from "../../../../order-svc/src/application/repositories/order.repository";
import { StockRepository } from "../../../../order-svc/src/application/repositories/stock.repository";
import { CompleteOrderUseCase } from "../../../../order-svc/src/application/use-cases/complete-order.use-case";
import { Order } from "../../../../order-svc/src/domain/entities/order.entity";

describe("CompleteOrderUseCase", () => {
  it("throws NotFoundException when order does not exist", async () => {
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
    const useCase = new CompleteOrderUseCase(orderRepository, stockRepository);

    await expect(useCase.execute("missing-order")).rejects.toBeInstanceOf(NotFoundException);
  });

  it("consumes stock and updates order status", async () => {
    const consume = vi.fn(async () => undefined);
    const update = vi.fn(async (order: Order) => order);
    const order = Order.place({
      orderNumber: "ORD-1",
      companyId: "COMP-1",
      createdByUserId: "USER-1",
      deliveryAddressId: "ADDR-1",
      items: [{ skuId: "SKU-1", quantity: 2, unitPrice: 10 }]
    });
    const orderRepository: OrderRepository = {
      create: async (currentOrder: Order) => currentOrder,
      findById: async () => order,
      list: async () => [],
      update
    };
    const stockRepository: StockRepository = {
      ensureAvailability: async () => undefined,
      consume,
      setStock: async () => undefined
    };
    const useCase = new CompleteOrderUseCase(orderRepository, stockRepository);

    const result = await useCase.execute(order.id.toString());

    expect(result.status).toBe("CONCLUIDO");
    expect(consume).toHaveBeenCalledWith([{ skuId: "SKU-1", quantity: 2 }]);
    expect(update).toHaveBeenCalledOnce();
  });
});
