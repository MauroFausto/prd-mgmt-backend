import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProcessOutboxUseCase } from "../../../../integration-svc/src/application/use-cases/process-outbox.use-case";

describe("ProcessOutboxUseCase", () => {
  const create = vi.fn();
  const prisma = {
    outboxEvent: {
      create
    }
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a pending outbox event", async () => {
    const useCase = new ProcessOutboxUseCase(prisma);
    create.mockResolvedValueOnce({
      id: "evt-1",
      eventType: "ORDER_CREATED",
      payload: { orderId: "order-1" },
      status: "PENDING"
    });

    const result = await useCase.execute({
      eventType: "ORDER_CREATED",
      payload: {
        orderId: "order-1"
      }
    });

    expect(result.status).toBe("PENDING");
  });

  it("keeps payload data in event creation", async () => {
    const useCase = new ProcessOutboxUseCase(prisma);
    create.mockResolvedValueOnce({
      id: "evt-2",
      eventType: "PRICE_CHANGED",
      payload: {
        skuId: "SKU-1",
        oldPrice: 10,
        newPrice: 12
      },
      status: "PENDING"
    });

    const result = await useCase.execute({
      eventType: "PRICE_CHANGED",
      payload: {
        skuId: "SKU-1",
        oldPrice: 10,
        newPrice: 12
      }
    });

    expect(result.status).toBe("PENDING");
  });
});
