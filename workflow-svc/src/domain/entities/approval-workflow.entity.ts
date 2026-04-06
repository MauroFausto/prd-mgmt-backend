import { AggregateRoot, Guard } from "@product-mgmt/shared";

type ApprovalWorkflowProps = {
  productId: string;
  workflowType: string;
  status: "OPEN" | "CLOSED";
};

export class ApprovalWorkflow extends AggregateRoot<ApprovalWorkflowProps> {
  static create(input: { productId: string; workflowType: string }): ApprovalWorkflow {
    Guard.againstEmptyString(input.productId, "productId");
    Guard.againstEmptyString(input.workflowType, "workflowType");
    return new ApprovalWorkflow({ ...input, status: "OPEN" });
  }

  get status(): "OPEN" | "CLOSED" {
    return this.props.status;
  }
}
