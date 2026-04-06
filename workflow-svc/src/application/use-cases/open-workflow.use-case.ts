import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { ApprovalWorkflow } from "../../domain/entities/approval-workflow.entity";

type ApprovalWorkflowDelegate = {
  create(args: unknown): Promise<{ id: string; productId: string; workflowType: string; status: string }>;
};

export type OpenWorkflowInput = { productId: string; workflowType: string };

export type OpenWorkflowOutput = {
  id: string;
  productId: string;
  workflowType: string;
  status: string;
};

@Injectable()
export class OpenWorkflowUseCase {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get approvalWorkflowDelegate(): ApprovalWorkflowDelegate {
    return (this.prisma as unknown as { approvalWorkflow: ApprovalWorkflowDelegate }).approvalWorkflow;
  }

  async execute(input: OpenWorkflowInput): Promise<OpenWorkflowOutput> {
    if (!input.productId || !input.workflowType) {
      throw new BadRequestException("productId and workflowType are required");
    }
    const workflow = ApprovalWorkflow.create(input);
    return this.approvalWorkflowDelegate.create({
      data: {
        productId: input.productId,
        workflowType: input.workflowType,
        status: workflow.status
      },
      select: {
        id: true,
        productId: true,
        workflowType: true,
        status: true
      }
    });
  }
}
