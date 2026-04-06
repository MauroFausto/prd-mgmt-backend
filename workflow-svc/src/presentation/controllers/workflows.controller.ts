import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { OpenWorkflowUseCase } from "../../application/use-cases/open-workflow.use-case";

@Controller("api/workflows")
@UseGuards(JwtAuthGuard)
export class WorkflowsController {
  constructor(private readonly openWorkflowUseCase: OpenWorkflowUseCase) {}

  @Post()
  open(@Body() body: { productId: string; workflowType: string }) {
    return this.openWorkflowUseCase.execute(body);
  }
}
