import { Order } from "../../domain/entities/order.entity";

export const ORDER_REPOSITORY = "ORDER_REPOSITORY";

export interface OrderRepository {
  create(order: Order): Promise<Order>;
  findById(id: string): Promise<Order | null>;
  list(): Promise<Order[]>;
  update(order: Order): Promise<Order>;
}
