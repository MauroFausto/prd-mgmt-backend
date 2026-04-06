import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../repositories/order.repository";

@Injectable()
export class CancelOrderUseCase {
  constructor(@Inject(ORDER_REPOSITORY) private readonly orderRepository: OrderRepository) {}

  async execute(id: string) {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new NotFoundException("Order not found");
    }
    order.cancel();
    return this.orderRepository.update(order);
  }
}
