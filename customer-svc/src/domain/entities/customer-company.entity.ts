import { AggregateRoot, Guard } from "@product-mgmt/shared";

type CustomerCompanyProps = {
  tenantId: string;
  legalName: string;
  taxId: string;
  status: "PENDING_APPROVAL" | "ACTIVE" | "SUSPENDED" | "INACTIVE";
};

export class CustomerCompany extends AggregateRoot<CustomerCompanyProps> {
  static create(input: { tenantId: string; legalName: string; taxId: string }): CustomerCompany {
    Guard.againstEmptyString(input.tenantId, "tenantId");
    Guard.againstEmptyString(input.legalName, "legalName");
    Guard.againstEmptyString(input.taxId, "taxId");
    return new CustomerCompany({ ...input, status: "PENDING_APPROVAL" });
  }

  approve(): void {
    this.props.status = "ACTIVE";
  }

  get status(): CustomerCompanyProps["status"] {
    return this.props.status;
  }
}
