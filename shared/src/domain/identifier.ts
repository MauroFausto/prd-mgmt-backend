import { randomUUID } from "crypto";

export class UniqueEntityId {
  private constructor(private readonly value: string) {}

  static create(value?: string): UniqueEntityId {
    return new UniqueEntityId(value ?? randomUUID());
  }

  toString(): string {
    return this.value;
  }

  equals(other: UniqueEntityId): boolean {
    return this.value === other.value;
  }
}
