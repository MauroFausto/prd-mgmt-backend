import { describe, expect, it } from "vitest";
import { CustomerCompany } from "../../../../customer-svc/src/domain/entities/customer-company.entity";

describe("CustomerCompany", () => {
  it("starts in pending approval", () => {
    const company = CustomerCompany.create({ tenantId: "t", legalName: "ACME LTDA", taxId: "123" });
    expect(company.status).toBe("PENDING_APPROVAL");
  });
});
