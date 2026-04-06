import { describe, expect, it } from "vitest";
import { User } from "../../../../identity-svc/src/domain/entities/user.entity";

describe("User entity", () => {
  it("creates active user with default status", () => {
    const user = User.create({
      tenantId: "t-1",
      email: "john@acme.com",
      fullName: "John"
    });
    expect(user.email).toBe("john@acme.com");
    expect(user.status).toBe("PENDING");
  });
});
