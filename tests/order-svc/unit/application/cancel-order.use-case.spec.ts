import { NotFoundException } from "@nestjs/common";
import { describe, expect, it } from "vitest";
import { OrderRepository } from "../../../../order-svc/src/application/repositories/order.repository";
import { CancelOrderUseCase } from "../../../../order-svc/src/application/use-cases/cancel-order.use-case";
import { Order } from "../../../../order-svc/src/domain/entities/order.entity";

describe("CancelOrderUseCase", () => {
  it("throws NotFoundException when order does not exist", async () => {
    const repository: OrderRepository = {
      create: async (order: Order) => order,
      findById: async () => null,
      list: async () => [],
      update: async (order: Order) => order
    };
    const useCase = new CancelOrderUseCase(repository);

    await expect(useCase.execute("missing-order")).rejects.toBeInstanceOf(NotFoundException);
  });

  it("throws when order is already completed", async () => {
    const order = Order.place({
      orderNumber: "ORD-1",
      companyId: "COMP-1",
      createdByUserId: "USER-1",
      deliveryAddressId: "ADDR-1",
      items: [{ skuId: "SKU-1", quantity: 1, unitPrice: 20 }]
    });
    order.complete();
    const repository: OrderRepository = {
      create: async (currentOrder: Order) => currentOrder,
      findById: async () => order,
      list: async () => [],
      update: async (currentOrder: Order) => currentOrder
    };
    const useCase = new CancelOrderUseCase(repository);

    await expect(useCase.execute(order.id.toString())).rejects.toThrow("completed orders cannot be cancelled");
  });
});
