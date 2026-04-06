import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { ProcessOutboxUseCase } from "./application/use-cases/process-outbox.use-case";
import { OutboxController } from "./presentation/controllers/outbox.controller";

@Module({
  imports: [PinoLoggerModule.forService("integration-svc")],
  controllers: [OutboxController],
  providers: [PrismaClient, ProcessOutboxUseCase]
})
export class AppModule {}
