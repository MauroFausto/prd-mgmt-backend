import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { ProcessOutboxUseCase } from "../../application/use-cases/process-outbox.use-case";

@Controller("api/outbox")
@UseGuards(JwtAuthGuard)
export class OutboxController {
  constructor(private readonly processOutboxUseCase: ProcessOutboxUseCase) {}

  @Post()
  enqueue(@Body() body: { eventType: string; payload: Record<string, unknown> }) {
    return this.processOutboxUseCase.execute(body);
  }
}
