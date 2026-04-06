import { BadRequestException } from "@nestjs/common";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OpenWorkflowUseCase } from "../../../../workflow-svc/src/application/use-cases/open-workflow.use-case";

describe("OpenWorkflowUseCase", () => {
  const create = vi.fn();
  const prisma = {
    approvalWorkflow: {
      create
    }
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("opens a workflow in OPEN status", async () => {
    const useCase = new OpenWorkflowUseCase(prisma);
    create.mockResolvedValueOnce({
      id: "wf-1",
      productId: "product-1",
      workflowType: "PRODUCT_APPROVAL",
      status: "OPEN"
    });

    const result = await useCase.execute({
      productId: "product-1",
      workflowType: "PRODUCT_APPROVAL"
    });

    expect(result.status).toBe("OPEN");
  });

  it("throws when productId is missing", async () => {
    const useCase = new OpenWorkflowUseCase(prisma);

    await expect(
      useCase.execute({
        productId: "",
        workflowType: "PRODUCT_APPROVAL"
      })
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
