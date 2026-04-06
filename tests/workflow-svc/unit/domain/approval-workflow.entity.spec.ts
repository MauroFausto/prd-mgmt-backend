import { describe, expect, it } from "vitest";
import { ApprovalWorkflow } from "../../../../workflow-svc/src/domain/entities/approval-workflow.entity";

describe("ApprovalWorkflow", () => {
  it("starts opened", () => {
    const wf = ApprovalWorkflow.create({ productId: "p-1", workflowType: "PRODUCT_REVIEW" });
    expect(wf.status).toBe("OPEN");
  });
});
