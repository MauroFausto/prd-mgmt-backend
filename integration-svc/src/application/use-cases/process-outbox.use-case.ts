import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { OutboxEvent } from "../../domain/entities/outbox-event.entity";

type OutboxEventDelegate = {
  create(args: unknown): Promise<{ id: string; eventType: string; payload: Record<string, unknown>; status: string }>;
};

export type ProcessOutboxInput = {
  eventType: string;
  payload: Record<string, unknown>;
};

export type ProcessOutboxOutput = {
  id: string;
  eventType: string;
  payload: Record<string, unknown>;
  status: string;
};

@Injectable()
export class ProcessOutboxUseCase {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get outboxEventDelegate(): OutboxEventDelegate {
    return (this.prisma as unknown as { outboxEvent: OutboxEventDelegate }).outboxEvent;
  }

  async execute(input: ProcessOutboxInput): Promise<ProcessOutboxOutput> {
    if (!input.eventType) {
      throw new BadRequestException("eventType is required");
    }
    const event = OutboxEvent.create(input);
    return this.outboxEventDelegate.create({
      data: {
        eventType: input.eventType,
        payload: input.payload,
        status: event.status
      },
      select: {
        id: true,
        eventType: true,
        payload: true,
        status: true
      }
    });
  }
}
