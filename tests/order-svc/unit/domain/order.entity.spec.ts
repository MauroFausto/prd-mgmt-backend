import { describe, expect, it } from "vitest";
import { Order } from "../../../../order-svc/src/domain/entities/order.entity";

describe("Order", () => {
  it("starts as pending confirmation", () => {
    const order = Order.place({
      orderNumber: "ORD-1",
      companyId: "c",
      createdByUserId: "u",
      deliveryAddressId: "a",
      items: [{ skuId: "SKU-1", quantity: 2, unitPrice: 15 }]
    });
    expect(order.status).toBe("PENDENTE");
    expect(order.totalAmount).toBe(30);
  });

  it("rejects empty items list", () => {
    expect(() =>
      Order.place({
        orderNumber: "ORD-2",
        companyId: "c",
        createdByUserId: "u",
        deliveryAddressId: "a",
        items: []
      })
    ).toThrow("items cannot be empty");
  });

  it("prevents completing a cancelled order", () => {
    const order = Order.place({
      orderNumber: "ORD-3",
      companyId: "c",
      createdByUserId: "u",
      deliveryAddressId: "a",
      items: [{ skuId: "SKU-1", quantity: 1, unitPrice: 10 }]
    });
    order.cancel();

    expect(() => order.complete()).toThrow("cancelled orders cannot be completed");
  });
});
