import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../repositories/order.repository";
import { STOCK_REPOSITORY, StockRepository } from "../repositories/stock.repository";

@Injectable()
export class CompleteOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orderRepository: OrderRepository,
    @Inject(STOCK_REPOSITORY) private readonly stockRepository: StockRepository
  ) {}

  async execute(id: string) {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new NotFoundException("Order not found");
    }
    await this.stockRepository.consume(order.items.map((item) => ({ skuId: item.skuId, quantity: item.quantity })));
    order.complete();
    return this.orderRepository.update(order);
  }
}
