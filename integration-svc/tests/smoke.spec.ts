import { describe, expect, it } from "vitest";
import { OutboxEvent } from "../src/domain/entities/outbox-event.entity";

describe("integration smoke", () => {
  it("creates pending outbox event", () => {
    const event = OutboxEvent.create({ eventType: "Test", payload: {} });
    expect(event.status).toBe("PENDING");
  });
});
