import { AggregateRoot, Guard } from "@product-mgmt/shared";
import { UniqueEntityId } from "@product-mgmt/shared";

export type OrderStatus = "PENDENTE" | "CONCLUIDO" | "CANCELADO";

export type OrderItem = {
  skuId: string;
  quantity: number;
  unitPrice: number;
};

type OrderProps = {
  orderNumber: string;
  companyId: string;
  createdByUserId: string;
  deliveryAddressId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
};

export class Order extends AggregateRoot<OrderProps> {
  static place(input: Omit<OrderProps, "status" | "totalAmount">): Order {
    Guard.againstEmptyString(input.orderNumber, "orderNumber");
    Guard.againstEmptyString(input.companyId, "companyId");
    if (input.items.length === 0) {
      throw new Error("items cannot be empty");
    }
    const totalAmount = input.items.reduce((acc, item) => {
      if (item.quantity <= 0) throw new Error("item quantity must be greater than zero");
      if (item.unitPrice < 0) throw new Error("item unitPrice cannot be negative");
      return acc + item.quantity * item.unitPrice;
    }, 0);
    return new Order({ ...input, totalAmount, status: "PENDENTE" });
  }

  static restore(input: OrderProps & { id: string }): Order {
    return new Order(
      {
        orderNumber: input.orderNumber,
        companyId: input.companyId,
        createdByUserId: input.createdByUserId,
        deliveryAddressId: input.deliveryAddressId,
        items: input.items,
        totalAmount: input.totalAmount,
        status: input.status
      },
      UniqueEntityId.create(input.id)
    );
  }

  complete(): void {
    if (this.props.status === "CANCELADO") {
      throw new Error("cancelled orders cannot be completed");
    }
    this.props.status = "CONCLUIDO";
  }

  cancel(): void {
    if (this.props.status === "CONCLUIDO") {
      throw new Error("completed orders cannot be cancelled");
    }
    this.props.status = "CANCELADO";
  }

  get status(): OrderStatus {
    return this.props.status;
  }

  get items(): OrderItem[] {
    return this.props.items;
  }

  get totalAmount(): number {
    return this.props.totalAmount;
  }

  get orderNumber(): string {
    return this.props.orderNumber;
  }

  get companyId(): string {
    return this.props.companyId;
  }

  get createdByUserId(): string {
    return this.props.createdByUserId;
  }

  get deliveryAddressId(): string {
    return this.props.deliveryAddressId;
  }
}
