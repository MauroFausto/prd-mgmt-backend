import { DomainEvent } from "./domain-event";
import { Entity } from "./entity";
export declare abstract class AggregateRoot<TProps> extends Entity<TProps> {
    private readonly domainEvents;
    protected addDomainEvent(event: DomainEvent): void;
    pullDomainEvents(): DomainEvent[];
}
