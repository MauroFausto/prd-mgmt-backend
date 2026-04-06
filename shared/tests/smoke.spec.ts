import { describe, expect, it } from "vitest";
import { UniqueEntityId } from "../src";

describe("shared smoke", () => {
  it("creates identifiers", () => {
    const id = UniqueEntityId.create();
    expect(id.toString().length).toBeGreaterThan(0);
  });
});
