import { describe, expect, it } from "vitest";
import { Entity, UniqueEntityId } from "@product-mgmt/shared";

class SampleEntity extends Entity<{ name: string }> {
  static create(name: string, id?: UniqueEntityId): SampleEntity {
    return new SampleEntity({ name }, id);
  }
}

describe("Entity", () => {
  it("compares equality by id", () => {
    const id = UniqueEntityId.create();
    const a = SampleEntity.create("a", id);
    const b = SampleEntity.create("b", id);
    expect(a.equals(b)).toBe(true);
  });
});
