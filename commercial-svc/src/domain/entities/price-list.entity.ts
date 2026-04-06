import { AggregateRoot, Guard } from "@product-mgmt/shared";

type PriceListProps = {
  companyId: string;
  code: string;
  currencyCode: string;
};

export class PriceList extends AggregateRoot<PriceListProps> {
  static create(input: PriceListProps): PriceList {
    Guard.againstEmptyString(input.companyId, "companyId");
    Guard.againstEmptyString(input.code, "code");
    return new PriceList(input);
  }

  get code(): string {
    return this.props.code;
  }
}
