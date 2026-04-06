import { Inject, Injectable } from "@nestjs/common";
import { Order } from "../../domain/entities/order.entity";
import { ORDER_REPOSITORY, OrderRepository } from "../repositories/order.repository";
import { STOCK_REPOSITORY, StockRepository } from "../repositories/stock.repository";

type PlaceOrderItem = {
  skuId: string;
  quantity: number;
  unitPrice: number;
};

@Injectable()
export class PlaceOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orderRepository: OrderRepository,
    @Inject(STOCK_REPOSITORY) private readonly stockRepository: StockRepository
  ) {}

  async execute(input: {
    orderNumber: string;
    companyId: string;
    createdByUserId: string;
    deliveryAddressId: string;
    items: PlaceOrderItem[];
  }): Promise<Order> {
    await this.stockRepository.ensureAvailability(input.items);
    const order = Order.place(input);
    return this.orderRepository.create(order);
  }
}
