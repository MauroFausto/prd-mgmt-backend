import { Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Order } from "../../domain/entities/order.entity";
import { OrderRepository } from "../../application/repositories/order.repository";

type OrderItemRecord = {
  skuId: string;
  quantity: number | string;
  unitPriceSnapshot: number | string;
};

type OrderRecord = {
  id: string;
  orderNumber: string;
  companyId: string;
  createdByUserId: string;
  deliveryAddressId: string;
  status: string;
  totalAmount: number | string;
  items: OrderItemRecord[];
};

type OrderDelegate = {
  create(args: unknown): Promise<unknown>;
  findUnique(args: unknown): Promise<OrderRecord | null>;
  findMany(args: unknown): Promise<OrderRecord[]>;
  update(args: unknown): Promise<unknown>;
};

@Injectable()
export class PrismaOrderRepository implements OrderRepository {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get orderDelegate(): OrderDelegate {
    return (this.prisma as unknown as { order: OrderDelegate }).order;
  }

  async create(order: Order): Promise<Order> {
    await this.orderDelegate.create({
      data: {
        id: order.id.toString(),
        orderNumber: order.orderNumber,
        companyId: order.companyId,
        createdByUserId: order.createdByUserId,
        deliveryAddressId: order.deliveryAddressId,
        status: order.status,
        paymentStatus: "PENDING",
        totalAmount: order.totalAmount,
        items: {
          create: order.items.map((item) => ({
            skuId: item.skuId,
            skuCode: item.skuId,
            productName: `Product ${item.skuId}`,
            quantity: item.quantity,
            unitPriceSnapshot: item.unitPrice,
            totalPrice: item.quantity * item.unitPrice,
            itemStatus: "PENDING"
          }))
        }
      }
    });
    return order;
  }

  async findById(id: string): Promise<Order | null> {
    const record = await this.orderDelegate.findUnique({
      where: { id },
      include: { items: true }
    });
    if (!record) return null;
    return Order.restore({
      id: record.id,
      orderNumber: record.orderNumber,
      companyId: record.companyId,
      createdByUserId: record.createdByUserId,
      deliveryAddressId: record.deliveryAddressId,
      status: record.status as "PENDENTE" | "CONCLUIDO" | "CANCELADO",
      totalAmount: Number(record.totalAmount),
      items: record.items.map((item) => ({
        skuId: item.skuId,
        quantity: Number(item.quantity),
        unitPrice: Number(item.unitPriceSnapshot)
      }))
    });
  }

  async list(): Promise<Order[]> {
    const records = await this.orderDelegate.findMany({
      include: { items: true },
      orderBy: { requestedAt: "desc" }
    });
    return records.map((record) =>
      Order.restore({
        id: record.id,
        orderNumber: record.orderNumber,
        companyId: record.companyId,
        createdByUserId: record.createdByUserId,
        deliveryAddressId: record.deliveryAddressId,
        status: record.status as "PENDENTE" | "CONCLUIDO" | "CANCELADO",
        totalAmount: Number(record.totalAmount),
        items: record.items.map((item) => ({
          skuId: item.skuId,
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPriceSnapshot)
        }))
      })
    );
  }

  async update(order: Order): Promise<Order> {
    await this.orderDelegate.update({
      where: { id: order.id.toString() },
      data: { status: order.status, totalAmount: order.totalAmount }
    });
    return order;
  }
}
