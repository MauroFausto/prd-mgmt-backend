import { describe, expect, it } from "vitest";
import { ApprovalWorkflow } from "../src/domain/entities/approval-workflow.entity";

describe("workflow smoke", () => {
  it("creates workflow", () => {
    const wf = ApprovalWorkflow.create({ productId: "p", workflowType: "review" });
    expect(wf.status).toBe("OPEN");
  });
});
