import { describe, expect, it } from "vitest";
import { User } from "../../../../identity-svc/src/domain/entities/user.entity";

describe("User domain integrity", () => {
  it("allows explicit status override for restored users", () => {
    const user = User.create({
      tenantId: "tenant-1",
      email: "john@acme.com",
      fullName: "John Doe",
      status: "ACTIVE"
    });

    expect(user.status).toBe("ACTIVE");
  });

  it("throws when email is empty", () => {
    expect(() =>
      User.create({
        tenantId: "tenant-1",
        email: "",
        fullName: "John Doe"
      })
    ).toThrow("email");
  });
});
