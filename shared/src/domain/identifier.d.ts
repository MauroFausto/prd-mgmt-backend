export declare class UniqueEntityId {
    private readonly value;
    private constructor();
    static create(value?: string): UniqueEntityId;
    toString(): string;
    equals(other: UniqueEntityId): boolean;
}
