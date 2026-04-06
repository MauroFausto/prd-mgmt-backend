import { AggregateRoot } from "@product-mgmt/shared";

type OutboxEventProps = {
  eventType: string;
  payload: Record<string, unknown>;
  status: "PENDING" | "PROCESSED" | "FAILED";
};

export class OutboxEvent extends AggregateRoot<OutboxEventProps> {
  static create(input: { eventType: string; payload: Record<string, unknown> }): OutboxEvent {
    return new OutboxEvent({
      ...input,
      status: "PENDING"
    });
  }

  get status(): OutboxEventProps["status"] {
    return this.props.status;
  }
}
