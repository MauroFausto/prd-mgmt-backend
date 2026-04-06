import { AggregateRoot, Guard } from "@product-mgmt/shared";

type UserProps = {
  tenantId: string;
  email: string;
  fullName: string;
  status: "PENDING" | "ACTIVE" | "LOCKED" | "SUSPENDED" | "DISABLED";
};

export class User extends AggregateRoot<UserProps> {
  static create(input: Omit<UserProps, "status"> & { status?: UserProps["status"] }): User {
    Guard.againstEmptyString(input.tenantId, "tenantId");
    Guard.againstEmptyString(input.email, "email");
    Guard.againstEmptyString(input.fullName, "fullName");
    return new User({
      ...input,
      status: input.status ?? "PENDING"
    });
  }

  get email(): string {
    return this.props.email;
  }

  get status(): UserProps["status"] {
    return this.props.status;
  }
}
