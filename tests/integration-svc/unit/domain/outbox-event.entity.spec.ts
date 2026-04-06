import { describe, expect, it } from "vitest";
import { OutboxEvent } from "../../../../integration-svc/src/domain/entities/outbox-event.entity";

describe("OutboxEvent", () => {
  it("starts pending", () => {
    const event = OutboxEvent.create({ eventType: "OrderPlaced", payload: { orderId: "o-1" } });
    expect(event.status).toBe("PENDING");
  });
});
