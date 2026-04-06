import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { OpenWorkflowUseCase } from "./application/use-cases/open-workflow.use-case";
import { WorkflowsController } from "./presentation/controllers/workflows.controller";

@Module({
  imports: [PinoLoggerModule.forService("workflow-svc")],
  controllers: [WorkflowsController],
  providers: [PrismaClient, OpenWorkflowUseCase]
})
export class AppModule {}
