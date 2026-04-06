export interface DomainEvent {
    eventName: string;
    occurredAt: Date;
    aggregateId: string;
    payload: Record<string, unknown>;
}
