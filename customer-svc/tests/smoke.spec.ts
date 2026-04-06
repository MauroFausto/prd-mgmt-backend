import { describe, expect, it } from "vitest";
import { CustomerCompany } from "../src/domain/entities/customer-company.entity";

describe("customer smoke", () => {
  it("creates company", () => {
    const company = CustomerCompany.create({ tenantId: "t", legalName: "ACME", taxId: "123" });
    expect(company.status).toBe("PENDING_APPROVAL");
  });
});
