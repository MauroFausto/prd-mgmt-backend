import { describe, expect, it } from "vitest";
import { User } from "../src/domain/entities/user.entity";

describe("identity smoke", () => {
  it("creates user", () => {
    const user = User.create({ tenantId: "t", email: "a@a.com", fullName: "A" });
    expect(user.status).toBe("PENDING");
  });
});
